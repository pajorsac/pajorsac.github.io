/* Pajor · Lector de huella DigitalPersona (HID U.are.U 4500 y compatibles).
   Requiere en Windows el "HID Authentication Device Client".
   Uso: const s = await PajorHuella.capturar({ onEstado, onCaptura, onError }); ... s.detener(); */
(function () {
  var BASE = (function () { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^/]*$/, '') : '/vendor/dp/'; })();
  var ARCHIVOS = ['websdk.client.js', 'dp.core.min.js', 'dp.devices.min.js'];
  var cargando = null;

  function script(src) {
    return new Promise(function (ok, mal) {
      var s = document.createElement('script'); s.src = src; s.async = false;
      s.onload = function () { ok(); }; s.onerror = function () { mal(new Error('No se pudo cargar ' + src)); };
      document.head.appendChild(s);
    });
  }
  function cargar() {
    if (window.dp && window.dp.devices && window.WebSdk) return Promise.resolve();
    if (!cargando) cargando = ARCHIVOS.reduce(function (p, f) { return p.then(function () { return script(BASE + f); }); }, Promise.resolve());
    return cargando;
  }

  // La muestra PNG llega en base64url. Según la versión del cliente puede venir directa o
  // envuelta en UTF-8; probamos las dos y nos quedamos con la que empiece como un PNG real.
  function b64urlA64(s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return s; }
  function esPng(b64) { try { var b = atob(b64.slice(0, 12)); return b.charCodeAt(0) === 0x89 && b.slice(1, 4) === 'PNG'; } catch (e) { return false; } }
  function muestraAPng(m) {
    if (m && typeof m === 'object') m = m.Data || m.data || '';
    var a = b64urlA64(m);
    if (esPng(a)) return 'data:image/png;base64,' + a;
    try {
      var bin = atob(a), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var txt = new TextDecoder().decode(bytes), b = btoa(txt);
      if (esPng(b)) return 'data:image/png;base64,' + b;
      var b2 = b64urlA64(txt); if (esPng(b2)) return 'data:image/png;base64,' + b2;
    } catch (e) {}
    return 'data:image/png;base64,' + a;
  }
  // Pasa a JPEG con fondo blanco y recorta el borde vacío, para el contrato PDF.
  function aJpeg(png) {
    return new Promise(function (ok) {
      var im = new Image();
      im.onload = function () {
        var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0);
        ok({ url: c.toDataURL('image/jpeg', 0.92), w: c.width, h: c.height });
      };
      im.onerror = function () { ok({ url: png, w: 0, h: 0 }); };
      im.src = png;
    });
  }
  var CALIDAD = ['Buena', 'Sin imagen', 'Muy clara', 'Muy oscura', 'Con ruido', 'Poco contraste', 'Poca huella visible', 'Dedo no centrado', 'No parece un dedo', 'Dedo muy arriba', 'Dedo muy abajo', 'Dedo muy a la izquierda', 'Dedo muy a la derecha', 'Lectura extraña', 'Movimiento muy rápido', 'Dedo torcido', 'Lectura muy corta', 'Movimiento muy lento', 'Movimiento al revés', 'Presiona muy fuerte', 'Presiona muy suave', 'Dedo mojado', 'Dedo falso', 'Huella muy pequeña', 'Dedo muy girado'];

  function capturar(op) {
    op = op || {};
    var est = op.onEstado || function () {}, err = op.onError || function () {};
    var lector = null, vivo = true, conectado = false;
    est('cargando', 'Preparando el lector…');
    var t = setTimeout(function () { if (vivo && !conectado) { est('sin-programa', 'No responde el programa de HID.'); err('sin-programa'); } }, 9000);
    return cargar().then(function () {
      var D = window.dp.devices; lector = new D.FingerprintReader();
      lector.on('CommunicationFailed', function () { if (!vivo) return; clearTimeout(t); est('sin-programa', 'No responde el programa de HID.'); err('sin-programa'); });
      lector.on('DeviceConnected', function () { if (vivo) iniciar(); });
      lector.on('DeviceDisconnected', function () { if (vivo) { est('sin-lector', 'Se desconectó el lector.'); } });
      lector.on('QualityReported', function (e) { if (!vivo) return; var q = CALIDAD[e.quality] || ('Código ' + e.quality); if (e.quality !== 0) est('calidad', 'Lectura no válida: ' + q + '. Vuelva a poner el dedo.'); });
      lector.on('ErrorOccurred', function (e) { if (vivo) est('error', 'Error del lector (' + e.error + '). Vuelva a intentar.'); });
      lector.on('SamplesAcquired', function (e) {
        if (!vivo) return;
        var png = muestraAPng((e.samples || [])[0]);
        aJpeg(png).then(function (j) { if (vivo) { est('listo', 'Huella capturada.'); op.onCaptura && op.onCaptura({ png: png, jpeg: j.url, ancho: j.w, alto: j.h, lector: e.deviceUid }); } });
      });
      function iniciar() {
        return lector.enumerateDevices().then(function (lista) {
          conectado = true; clearTimeout(t);
          if (!lista || !lista.length) { est('sin-lector', 'Programa de HID listo. Conecte el lector al puerto USB.'); return; }
          op.onLectores && op.onLectores(lista);
          return lector.startAcquisition(window.dp.devices.SampleFormat.PngImage, lista[0]).then(function () { est('esperando', 'Ponga el dedo índice derecho en el lector.'); });
        }).catch(function (e) { if (vivo) { est('sin-programa', 'No responde el programa de HID.'); err('sin-programa', e); } });
      }
      iniciar();
      return { detener: function () { vivo = false; clearTimeout(t); try { lector.stopAcquisition().catch(function () {}); } catch (e) {} try { lector.off(); } catch (e) {} } };
    }).catch(function (e) { clearTimeout(t); est('error', 'No se pudieron cargar las librerías del lector.'); err('carga', e); return { detener: function () {} }; });
  }

  window.PajorHuella = { cargar: cargar, capturar: capturar, muestraAPng: muestraAPng, DESCARGA: 'https://digitalpersona.hidglobal.com/lite-client/store/5.2.0/HID%20Authentication%20Device%20Client.exe' };
})();
