package app.norata;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.provider.DocumentsContract;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Guarda el respaldo en un archivo, con el «Guardar en…» de Android.
 *
 * Existe porque el WebView ignora los enlaces con `download` y no avisa: la
 * app decía «Respaldo exportado» y no había archivo. El porqué de no usar
 * `showSaveFilePicker` está en LEEME.md.
 *
 * guardar({ nombre, texto }) → { guardado: true }, o { guardado: false } si
 * la persona cerró la ventana sin elegir. Si no se pudo escribir, rechaza.
 */
@CapacitorPlugin(name = "RespaldoNorata")
public class RespaldoPlugin extends Plugin {

    @PluginMethod
    public void guardar(PluginCall call) {
        try {
            startActivityForResult(call, new Intent(Intent.ACTION_CREATE_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE)
                .setType("application/json")
                .putExtra(Intent.EXTRA_TITLE, call.getString("nombre")), "elegido");
        } catch (Exception e) {
            call.reject("No se pudo abrir la ventana de guardar", e);
        }
    }

    @ActivityCallback
    private void elegido(PluginCall call, ActivityResult r) {
        Uri uri = r.getResultCode() == Activity.RESULT_OK && r.getData() != null ? r.getData().getData() : null;
        if (uri == null) {
            if (call != null) call.resolve(new JSObject().put("guardado", false));
            return;
        }
        execute(() -> {
            /* `call` llega nulo si Android cerró la app con la ventana abierta:
               ya no hay texto que escribir. El archivo recién creado, vacío, se
               quita; uno que ya tenía algo es un respaldo tuyo y no se toca. */
            if (call == null) {
                try (android.content.res.AssetFileDescriptor a = getContext().getContentResolver().openAssetFileDescriptor(uri, "r")) {
                    if (a.getLength() == 0) DocumentsContract.deleteDocument(getContext().getContentResolver(), uri);
                } catch (Exception x) {}
                return;
            }
            // «wt»: si se elige un archivo que ya existía, vaciarlo antes. Con
            // «w» a secas, uno más largo dejaba su cola pegada al final.
            try (OutputStream o = getContext().getContentResolver().openOutputStream(uri, "wt")) {
                o.write(call.getString("texto").getBytes(StandardCharsets.UTF_8));
            } catch (Exception e) {
                // Android crea el archivo vacío ANTES de que se escriba. Uno a
                // medias parecería un respaldo bueno.
                try { DocumentsContract.deleteDocument(getContext().getContentResolver(), uri); } catch (Exception x) {}
                call.reject("No se pudo escribir el respaldo", e);
                return;
            }
            call.resolve(new JSObject().put("guardado", true));
        });
    }

    /* Capacitor guarda la llamada entera, con el respaldo dentro, por si
       Android cierra la app mientras se elige dónde. Android solo admite
       cerca de 1 MB ahí y cierra la app de golpe si se pasa. */
    @Override
    protected Bundle saveInstanceState() {
        return null;
    }
}
