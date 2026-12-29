// Va en android/app/src/main/java/<tu paquete>/, junto a MainActivity.java.
// La primera línea (`package`) tiene que ser LA MISMA que la de MainActivity.
package app.norata;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.net.Uri;
import android.os.SystemClock;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.TimeZone;

/* ============================================================
   Los widgets de Norata: las piezas compartidas
   ============================================================

   **La regla que lo ordena todo: el widget apunta, la app aplica.** Aquí no
   se suma XP, no se toca la racha y no se sincroniza nada. Lo que se marca en
   la pantalla de inicio queda en una cola con su día y su hora, y la página
   lo aplica al abrir por la misma puerta que un toque dentro de la app
   (`logMission`, js/04-misiones.js). Es el mecanismo de los avisos del
   Pomodoro (`jAplicarAvisos`), y por lo mismo: el estado de verdad es el de
   la página, que es la que sabe fusionar con otros dispositivos.

   **La página decide y esto pinta.** Lo que se enseña llega en una «foto»
   (`js/13c-widgets.js`): los próximos siete días con sus misiones y sus
   actividades, los textos en el idioma de la app y cada color ya resuelto
   para el mundo y el modo puestos. Un widget no lee CSS ni sabe de cadencias:
   solo elige el día de hoy dentro de la foto. Por eso viajan siete días y no
   uno — a medianoche tiene que cambiar de día sin que nadie abra la app.

   No depende de los avisos (`nativo/avisos/`): un APK puede traer uno sin el
   otro, y no comparten nada. */
final class Widgets {
    private Widgets() {}

    static final String PREFS = "norata-widgets";
    /* La acción del toque en una fila. Es un texto cualquiera, único en la app. */
    static final String MARCA = "norata.widgets.MARCA";
    static final String EXTRA_ID = "norataMision";
    /* Un toque en un widget del Pomodoro: cambiar de pestaña, de manera, o mover el reloj. */
    static final String POMO = "norata.widgets.POMO";
    static final String EXTRA_QUE = "norataQue";
    static final String EXTRA_WIDGET = "norataWidgetId";
    /* El latido que los repinta. Cada cuánto, en `armarTic`. */
    static final String TIC = "norata.widgets.TIC";

    /* Todos los widgets. Uno nuevo se da de alta aquí, en el manifiesto (lo hace
       el instalador) y con su función en `Pinta`. */
    static final Class<?>[] TODOS = {
            HoyWidget.class, SigueWidget.class, PomodoroWidget.class, LuciernagasWidget.class, RachaWidget.class,
            HabilidadWidget.class, ExpedicionWidget.class, ApuntarWidget.class, NodoWidget.class, ProyectoWidget.class
    };
    /* Adónde abrir la app. Lo lee `WidgetsPlugin` al arrancar o en `handleOnNewIntent`. */
    static final String EXTRA_IR = "norataWidget";

    static volatile WidgetsPlugin instancia;

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /* Por nombre y no por `R.id`: el paquete de estos archivos se reescribe al
       instalarlos y el `R` vive en el namespace de la app, que puede ser otro. */
    static int recurso(Context c, String tipo, String nombre) {
        return c.getResources().getIdentifier(nombre, tipo, c.getPackageName());
    }

    static int id(Context c, String nombre) { return recurso(c, "id", nombre); }

    /* ---------- La foto ---------- */
    static JSONObject foto(Context c) {
        String s = prefs(c).getString("foto", null);
        if (s == null) return new JSONObject();
        try { return new JSONObject(s); } catch (JSONException e) { return new JSONObject(); }
    }

    private static JSONArray cola(Context c) { return lista(c, "cola"); }

    private static JSONArray lista(Context c, String llave) {
        String s = prefs(c).getString(llave, null);
        if (s == null) return new JSONArray();
        try { return new JSONArray(s); } catch (JSONException e) { return new JSONArray(); }
    }

    /* Una foto que llega con marcas todavía en la cola no las trae contadas:
       la página la armó antes de aplicarlas. Se le vuelven a poner encima, o
       el widget desmarcaría solo lo que acabas de marcar. */
    static synchronized void guardarFoto(Context c, JSONObject f) {
        if (f == null) f = new JSONObject();
        JSONArray cola = cola(c);
        for (int i = 0; i < cola.length(); i++) {
            JSONObject e = cola.optJSONObject(i);
            if (e == null) continue;
            for (JSONObject m : filas(f, e.optString("dia"), e.optString("id"))) {
                int t = Math.max(1, m.optInt("t", 1));
                try { m.put("k", Math.max(0, Math.min(t, m.optInt("k") + e.optInt("d")))); m.put("dia", e.optString("dia")); } catch (JSONException x) { /* se queda como vino */ }
            }
        }
        prefs(c).edit().putString("foto", f.toString()).apply();
    }

    /* Todo lo que se marca con ese id. Una misión es de un día; una etapa del
       proyecto (0.7.219) no: sigue pendiente hasta que se hace, así que va en
       los siete días y además en `proy.pasos`, y se marca en todos a la vez.
       `dia` dice cuándo se marcó, para que mañana no salga como hecha (`plan`). */
    private static List<JSONObject> filas(JSONObject f, String dia, String id) {
        List<JSONObject> r = new ArrayList<>();
        JSONObject dias = f.optJSONObject("dias"), proy = f.optJSONObject("proy");
        boolean etapa = id.startsWith("etapa|");
        if (etapa && proy != null) juntar(proy.optJSONArray("pasos"), id, r);
        if (dias == null) return r;
        for (java.util.Iterator<String> it = dias.keys(); it.hasNext(); ) {
            String k = it.next();
            JSONObject d = etapa || k.equals(dia) ? dias.optJSONObject(k) : null;
            if (d != null) juntar(d.optJSONArray("misiones"), id, r);
        }
        return r;
    }

    private static void juntar(JSONArray ms, String id, List<JSONObject> r) {
        for (int i = 0; ms != null && i < ms.length(); i++) {
            JSONObject m = ms.optJSONObject(i);
            if (m != null && id.equals(m.optString("id"))) r.add(m);
        }
    }

    /* ---------- El día del perfil ----------
       La zona es la del perfil, no la del teléfono: la misma que usan
       `todayKey` y las marcas de las misiones. Un viaje no cambia de día. */
    static Calendar ahora(JSONObject f) {
        String z = f.optString("zona", "");
        return Calendar.getInstance(z.isEmpty() ? TimeZone.getDefault() : TimeZone.getTimeZone(z));
    }

    static String hoy(JSONObject f) {
        Calendar k = ahora(f);
        return String.format(Locale.US, "%04d-%02d-%02d", k.get(Calendar.YEAR), k.get(Calendar.MONTH) + 1, k.get(Calendar.DAY_OF_MONTH));
    }

    static int minuto(JSONObject f) {
        Calendar k = ahora(f);
        return k.get(Calendar.HOUR_OF_DAY) * 60 + k.get(Calendar.MINUTE);
    }

    /* El mismo formato de la rueda del Pomodoro (js/09d-jornada.js). */
    static String hora(int min) {
        int m = ((min % 1440) + 1440) % 1440, h = m / 60;
        return String.format(Locale.US, "%d:%02d %s", h % 12 == 0 ? 12 : h % 12, m % 60, h < 12 ? "AM" : "PM");
    }

    /* ---------- Los textos y los colores ----------
       Los de aquí son solo el suelo, para un widget puesto antes de abrir la
       app por primera vez después de instalar. */
    /* ---------- La cuenta: UNA forma de escribir el tiempo (0.7.214) ----------
       La regla es de la app y está contada en `jCuenta` (js/09d-jornada.js):
       con una hora o más, en minutos y sin segundos («87 min»); por debajo,
       «26:23» con dos cifras. Lo que falta se redondea hacia arriba y lo que
       se lleva (`sube`) hacia abajo. Es la misma de `Avisos.cuenta`
       (nativo/avisos/): al tocar una, las tres. Va repetida y no compartida
       porque un APK puede llevar los widgets sin los avisos. */
    static final long HORA = 3600000L;

    static String cuenta(JSONObject f, long ms, boolean sube) {
        ms = Math.max(0, ms);
        if (ms >= HORA) return tx(f, "min_n", "{n} min").replace("{n}", String.valueOf(sube ? ms / 60000L : (ms + 59999L) / 60000L));
        long s = sube ? ms / 1000L : (ms + 999L) / 1000L;
        return String.format(Locale.US, "%02d:%02d", s / 60, s % 60);
    }

    static String tx(JSONObject f, String llave, String suelo) {
        JSONObject t = f.optJSONObject("textos");
        String v = t == null ? "" : t.optString(llave, "");
        return v.isEmpty() ? suelo : v;
    }

    static int color(JSONObject f, String llave, String suelo) {
        JSONObject col = f.optJSONObject("colores");
        return tono(col == null ? null : col.optString(llave, null), suelo);
    }

    static int tono(String hex, String suelo) {
        try { return Color.parseColor(hex == null || hex.isEmpty() ? suelo : hex); }
        catch (IllegalArgumentException e) { return Color.parseColor(suelo); }
    }

    /* `t` de `a` sobre `b`, opaco: un widget no sabe de transparencias sobre su propio fondo. */
    static int mezcla(int a, int b, float t) {
        return Color.rgb(
                Math.round(Color.red(a) * t + Color.red(b) * (1 - t)),
                Math.round(Color.green(a) * t + Color.green(b) * (1 - t)),
                Math.round(Color.blue(a) * t + Color.blue(b) * (1 - t)));
    }

    /* ---------- Lo que toca hoy ----------
       El orden es el del boceto que aprobó Eduardo: arriba, fija, la actividad
       en curso (o la que sigue); en la lista, las misiones pendientes, luego
       las actividades que vienen y al final las misiones ya cumplidas. Lo
       calculan igual la cabecera y la lista, y por eso vive en un solo sitio. */
    static final class Plan {
        boolean hayDia;
        JSONObject tira;
        boolean enCurso;
        int total, hechas;
        final List<JSONObject> filas = new ArrayList<>();
    }

    static boolean cumplida(JSONObject m) {
        return m.optInt("k") >= Math.max(1, m.optInt("t", 1));
    }

    static Plan plan(JSONObject f) {
        Plan p = new Plan();
        JSONObject dias = f.optJSONObject("dias");
        JSONObject d = dias == null ? null : dias.optJSONObject(hoy(f));
        if (d == null) return p;
        p.hayDia = true;
        int ahora = minuto(f);

        List<JSONObject> luego = new ArrayList<>();
        JSONArray bs = d.optJSONArray("bloques");
        for (int i = 0; bs != null && i < bs.length(); i++) {
            JSONObject b = bs.optJSONObject(i);
            if (b == null) continue;
            int a = b.optInt("a"), z = b.optInt("b");
            int dur = ((z - a + 1440) % 1440) == 0 ? 1440 : (z - a + 1440) % 1440;
            if (((ahora - a + 1440) % 1440) < dur) { if (p.tira == null) { p.tira = b; p.enCurso = true; } }
            else if (a > ahora) luego.add(b);
        }
        Collections.sort(luego, (x, y) -> x.optInt("a") - y.optInt("a"));
        if (p.tira == null && !luego.isEmpty()) p.tira = luego.remove(0);

        List<JSONObject> hechas = new ArrayList<>();
        JSONArray ms = d.optJSONArray("misiones");
        for (int i = 0; ms != null && i < ms.length(); i++) {
            JSONObject m = ms.optJSONObject(i);
            if (m == null) continue;
            // La etapa que se marcó otro día ya no es de hoy: toca la que sigue.
            if (cumplida(m) && m.optString("id").startsWith("etapa|") && !hoy(f).equals(m.optString("dia", hoy(f)))) m = Pinta.paso(f.optJSONObject("proy"), false);
            if (m == null) continue;
            p.total++;
            if (cumplida(m)) { p.hechas++; hechas.add(m); } else p.filas.add(m);
        }
        p.filas.addAll(luego);
        p.filas.addAll(hechas);
        return p;
    }

    /* ---------- La cola ----------
       Un toque suma una; sobre una misión de una vez ya cumplida, la deshace
       (lo mismo que su botón dentro de la app). Una de varias veces ya
       completa no hace nada, también como dentro.

       Marcar y desmarcar seguido se anula AQUÍ y no llega a la app: aplicar
       las dos daría y quitaría el XP, y dejaría dos renglones en el registro
       de la habilidad por algo que no pasó. */
    static synchronized boolean marcar(Context c, String id) {
        if (id == null || id.isEmpty()) return false;
        JSONObject f = foto(c);
        String hoy = hoy(f);
        List<JSONObject> suyas = filas(f, hoy, id);
        if (suyas.isEmpty()) return false;
        JSONObject m = suyas.get(0);
        int t = Math.max(1, m.optInt("t", 1)), k = m.optInt("k");
        int d = k < t ? 1 : t == 1 ? -1 : 0;
        if (d == 0) return false;
        try {
            for (JSONObject x : suyas) { x.put("k", k + d); x.put("dia", hoy); }
            JSONArray cola = cola(c);
            boolean anulada = false;
            for (int i = cola.length() - 1; i >= 0 && !anulada; i--) {
                JSONObject e = cola.optJSONObject(i);
                if (e != null && id.equals(e.optString("id")) && (id.startsWith("etapa|") || hoy.equals(e.optString("dia"))) && e.optInt("d") == -d) {
                    cola.remove(i);
                    anulada = true;
                }
            }
            if (!anulada) {
                JSONObject e = new JSONObject();
                e.put("id", id); e.put("dia", hoy); e.put("d", d); e.put("t", System.currentTimeMillis());
                cola.put(e);
            }
            prefs(c).edit().putString("foto", f.toString()).putString("cola", cola.toString()).apply();
        } catch (JSONException e) { return false; }
        return true;
    }

    static synchronized JSONArray vaciarCola(Context c) {
        JSONArray cola = cola(c);
        prefs(c).edit().remove("cola").apply();
        return cola;
    }

    /* Lo que la página recoge no se suelta hasta que ella avisa que ya está en el
       disco (`recibidas`). El WebView tarda segundos en escribirlo, y si Android
       cerraba la app antes, lo marcado fuera se perdía. */
    static synchronized JSONArray entregar(Context c) {
        JSONArray l = lista(c, "entregadas"), n = vaciarCola(c);
        for (int i = 0; i < n.length(); i++) l.put(n.opt(i));
        prefs(c).edit().putString("entregadas", l.toString()).apply();
        return l;
    }

    static synchronized void recibidas(Context c, JSONArray ts) {
        java.util.HashSet<Long> ya = new java.util.HashSet<>();
        for (int i = 0; ts != null && i < ts.length(); i++) ya.add(ts.optLong(i));
        JSONArray l = lista(c, "entregadas"), n = new JSONArray();
        for (int i = 0; i < l.length(); i++) if (!ya.contains(l.optJSONObject(i).optLong("t"))) n.put(l.opt(i));
        prefs(c).edit().putString("entregadas", n.toString()).apply();
    }

    /* ---------- Repintar ---------- */
    static int puestos(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int n = 0;
        if (m != null) for (Class<?> k : TODOS) n += m.getAppWidgetIds(new ComponentName(c, k)).length;
        return n;
    }

    static void refrescar(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        if (m == null) return;
        boolean alguno = false;
        for (Class<?> k : TODOS) {
            int[] ids = m.getAppWidgetIds(new ComponentName(c, k));
            if (ids.length == 0) continue;
            alguno = true;
            try {
                WidgetNorata w = (WidgetNorata) k.getDeclaredConstructor().newInstance();
                for (int id : ids) w.pinta(c, m, id);
                w.despues(c, m, ids);
            } catch (Exception e) { /* un widget que falla no deja sin pintar a los demás */ }
        }
        if (alguno) armarTic(c);
    }

    /* El latido: una alarma que NO despierta el teléfono. Con la pantalla
       apagada no corre, y al encenderla se pone al día. Cada cuánto, depende de
       lo que haya a la vista:
         - un tramo del Pomodoro en marcha: cada 20 segundos, para que el aro y
           la arena avancen, y justo a su final, para decir «Tramo listo»;
         - un widget del Pomodoro puesto: al cambiar el minuto, que es cuando se
           mueve la aguja de la rueda;
         - lo demás: cada cinco minutos (la tira de «Ahora» de Hoy).
       Es una alarma inexacta: Android puede retrasarla unos segundos, y por
       eso lo que tiene que ir al segundo —las cuentas y la hora— no depende de
       esto, sino del cronómetro y del reloj del sistema. Sin ningún widget
       puesto no se arma (`refrescar` no llega aquí). */
    static void armarTic(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        if (am == null || m == null) return;
        long ya = System.currentTimeMillis(), en = 5 * 60000L;
        if (m.getAppWidgetIds(new ComponentName(c, PomodoroWidget.class)).length > 0) en = 60000L - ya % 60000L + 500;
        // Lo que corre: el reloj de los avisos si lo hay; si no, lo que dijo la página.
        JSONObject r = relojAvisos(c), p = foto(c).optJSONObject("pomo");
        long fin = r != null ? (r.optBoolean("pausado") ? 0 : r.optLong("fin", 0)) : p != null && p.optBoolean("corre") ? p.optLong("fin") : 0;
        boolean sube = r != null && !r.optBoolean("pausado") && r.optLong("inicio", 0) > 0;
        if (fin > ya) en = Math.min(Math.min(en, 20000L), fin - ya + 800);
        // Con una hora o más la cuenta va en minutos: se repinta justo al cambiar de minuto.
        if (fin - ya >= HORA) en = Math.min(en, (fin - ya) % 60000L + 300);
        else if (sube) en = Math.min(en, 20000L);
        Intent i = new Intent(c, HoyWidget.class).setAction(TIC);
        PendingIntent pi = PendingIntent.getBroadcast(c, 7900, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.set(AlarmManager.ELAPSED_REALTIME, SystemClock.elapsedRealtime() + Math.max(5000L, en), pi);
    }

    /* ---------- El puente con los avisos ----------
       El Pomodoro se mueve sin abrir la app gracias a los avisos
       (`nativo/avisos/`): su receptor ya sabe iniciar, pausar, seguir y parar
       con la app cerrada, poner la alarma del final y apuntárselo a la página.
       Aquí no se repite nada de eso: se le manda el mismo toque que manda un
       botón de la cortina, y se lee su reloj.

       Todo va POR NOMBRE y no por clase, para que un APK con los widgets y sin
       los avisos siga compilando y funcionando: sin ellos, `hayAvisos` dice
       que no y cada botón del Pomodoro abre la app, como antes. Los dos
       nombres de abajo son los de `Avisos.java`; si allí cambian, aquí también. */
    private static final String AVISOS_PREFS = "norata-avisos";
    private static final String AVISOS_ACCION = "app.norata.avisos.ACCION";

    private static String paquete() {
        String n = Widgets.class.getName();
        return n.substring(0, n.lastIndexOf('.'));
    }

    static boolean hayAvisos(Context c) {
        try { Class.forName(paquete() + ".AvisosReceptor"); return true; } catch (Throwable e) { return false; }
    }

    /* El reloj en curso tal como lo guardan los avisos, o null si no corre nada
       (o si la persona apagó «Avisarme fuera de la app»: entonces la página no
       lo manda, y el widget se queda con lo que diga la foto). */
    static JSONObject relojAvisos(Context c) {
        String s = c.getSharedPreferences(AVISOS_PREFS, Context.MODE_PRIVATE).getString("reloj", null);
        if (s == null) return null;
        try { return new JSONObject(s); } catch (JSONException e) { return null; }
    }

    static void aAvisos(Context c, String accion, JSONObject inicio) {
        try {
            Intent i = new Intent(AVISOS_ACCION);
            i.setClassName(c, paquete() + ".AvisosReceptor");
            i.putExtra("accion", accion);
            if (inicio != null) i.putExtra("inicio", inicio.toString());
            c.sendBroadcast(i);
        } catch (Exception e) { /* sin avisos: no pasa nada */ }
    }

    static PendingIntent alPomo(Context c, String que, int widget) {
        Intent i = new Intent(c, HoyWidget.class).setAction(POMO)
                .setData(Uri.parse("norata-widgets://pomo/" + que + "/" + widget)).putExtra(EXTRA_QUE, que).putExtra(EXTRA_WIDGET, widget);
        return PendingIntent.getBroadcast(c, 7400, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /* El toque que marca una misión, desde cualquier widget. Va siempre a
       `HoyWidget`, que es quien lo recibe aunque no esté puesto. La dirección
       distingue una misión de otra. */
    static PendingIntent alMarcar(Context c, String id) {
        Intent i = new Intent(c, HoyWidget.class).setAction(MARCA)
                .setData(Uri.parse("norata-widgets://marca/" + Uri.encode(id))).putExtra(EXTRA_ID, id);
        return PendingIntent.getBroadcast(c, 7150, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /* Cuántas marcas esperan en la cola a que se abra la app. */
    static synchronized int porCobrar(Context c) {
        JSONArray cola = cola(c);
        int n = 0;
        for (int i = 0; i < cola.length(); i++) {
            JSONObject e = cola.optJSONObject(i);
            if (e != null && e.optInt("d") > 0) n++;
        }
        return n;
    }

    /* Una clave de día más `n` días ("2026-10-03" + 7). Vacía si no se entiende. */
    static String sumar(String clave, int n) {
        try {
            String[] t = clave.split("-");
            Calendar k = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
            k.clear();
            k.set(Integer.parseInt(t[0]), Integer.parseInt(t[1]) - 1, Integer.parseInt(t[2]));
            k.add(Calendar.DAY_OF_MONTH, n);
            return String.format(Locale.US, "%04d-%02d-%02d", k.get(Calendar.YEAR), k.get(Calendar.MONTH) + 1, k.get(Calendar.DAY_OF_MONTH));
        } catch (Exception e) { return ""; }
    }

    /* Tocar la cabecera abre la app en Misiones. `singleTask` en MainActivity:
       no se abre otra encima. El código distingue un destino de otro, porque
       Android compara dos `PendingIntent` SIN mirar sus extras. */
    static PendingIntent abrir(Context c, String ir, int codigo) {
        Intent i = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (i == null) i = new Intent(Intent.ACTION_MAIN).setPackage(c.getPackageName());
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        i.putExtra(EXTRA_IR, ir);
        return PendingIntent.getActivity(c, codigo, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /* ---------- Los dibujos ----------
       Un widget solo sabe de marcos, textos e imágenes, así que lo que cambia
       de forma se dibuja aquí y viaja como imagen: la casilla (un aro del
       color de la misión, o el disco verde con su palomita), el cuadrito de
       una actividad y el aro del avance del día. */
    private static float dp(Context c, float v) { return v * c.getResources().getDisplayMetrics().density; }

    private static Paint pincel(int color, boolean trazo, float ancho) {
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(color);
        p.setStyle(trazo ? Paint.Style.STROKE : Paint.Style.FILL);
        p.setStrokeWidth(ancho);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setStrokeJoin(Paint.Join.ROUND);
        return p;
    }

    static Bitmap casilla(Context c, int color, boolean hecha, int hecho, int sobre) {
        int n = Math.round(dp(c, 22));
        Bitmap b = Bitmap.createBitmap(n, n, Bitmap.Config.ARGB_8888);
        Canvas k = new Canvas(b);
        float g = dp(c, 2), r = n / 2f;
        if (!hecha) {
            k.drawCircle(r, r, r - g / 2, pincel(color, true, g));
            return b;
        }
        k.drawCircle(r, r, r, pincel(hecho, false, 0));
        float u = n / 22f;
        Path p = new Path();
        p.moveTo(6.6f * u, 11.4f * u);
        p.lineTo(9.6f * u, 14.4f * u);
        p.lineTo(15.4f * u, 8.2f * u);
        k.drawPath(p, pincel(sobre, true, dp(c, 2.2f)));
        return b;
    }

    static Bitmap cuadrito(Context c, int color) {
        int n = Math.round(dp(c, 22));
        Bitmap b = Bitmap.createBitmap(n, n, Bitmap.Config.ARGB_8888);
        float m = dp(c, 6), r = dp(c, 3);
        new Canvas(b).drawRoundRect(new RectF(m, m, n - m, n - m), r, r, pincel(color, false, 0));
        return b;
    }

    static Bitmap aro(Context c, float parte, int carril, int color) {
        int n = Math.round(dp(c, 18));
        Bitmap b = Bitmap.createBitmap(n, n, Bitmap.Config.ARGB_8888);
        Canvas k = new Canvas(b);
        float g = dp(c, 3);
        RectF caja = new RectF(g / 2, g / 2, n - g / 2, n - g / 2);
        k.drawOval(caja, pincel(carril, true, g));
        if (parte > 0) k.drawArc(caja, -90, 360 * Math.min(1, parte), false, pincel(color, true, g));
        return b;
    }
}
