import { useState, useEffect, useRef } from 'preact/hooks';
import jsQR from 'jsqr';

function matchProductFromQr(rawCode, products) {
  const code = String(rawCode || '').trim();
  if (!code) return null;

  // 1. Check URL query ?product=...
  try {
    const u = new URL(code);
    const pid = u.searchParams.get('product');
    if (pid) {
      const hit = products.find((p) => p.id.toLowerCase() === pid.toLowerCase());
      if (hit) return hit;
    }
  } catch { /* not a full URL */ }

  // 2. Direct ID match (e.g. P-01, custom)
  const lower = code.toLowerCase();
  const byId = products.find((p) => p.id.toLowerCase() === lower || lower.includes(`product=${p.id.toLowerCase()}`));
  if (byId) return byId;

  // 3. Match by product name, brand or batch
  return products.find((p) =>
    lower.includes(p.id.toLowerCase()) ||
    (p.companyName && lower.includes(p.companyName.toLowerCase())) ||
    (p.batch && lower.includes(p.batch.toLowerCase())) ||
    p.name.toLowerCase().includes(lower)
  ) || null;
}

export default function QrScannerModal({ open, onClose, products, onSelectProduct, onOpenShareCard }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [manualCode, setManualCode] = useState('');
  const [foundProduct, setFoundProduct] = useState(null);
  const [lastRaw, setLastRaw] = useState('');

  function stopCamera() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }

  useEffect(() => {
    if (!open) {
      stopCamera();
      setFoundProduct(null);
      setStatusMsg('');
      setLastRaw('');
      setManualCode('');
    }
    return () => stopCamera();
  }, [open]);

  function handleDecodedValue(raw) {
    setLastRaw(raw);
    const match = matchProductFromQr(raw, products);
    if (match) {
      stopCamera();
      setFoundProduct(match);
      setStatusMsg('Código QR verificado correctamente.');
    } else {
      setStatusMsg(`QR leído («${raw.slice(0, 48)}»), pero no coincide con ningún producto registrado en VeriSol.`);
    }
  }

  async function startCamera() {
    setStatusMsg('');
    setFoundProduct(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatusMsg('Este navegador no permite abrir la cámara. Puedes subir una foto del QR o introducir el código.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (!videoRef.current) return;
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.play().then(() => {
          const tick = () => {
            const v = videoRef.current;
            const c = canvasRef.current;
            if (!v || !c || !streamRef.current) return;
            if (v.readyState === v.HAVE_ENOUGH_DATA && v.videoWidth > 0) {
              c.width = v.videoWidth;
              c.height = v.videoHeight;
              const ctx = c.getContext('2d', { willReadFrequently: true });
              ctx.drawImage(v, 0, 0, c.width, c.height);
              const imgData = ctx.getImageData(0, 0, c.width, c.height);
              const decoded = jsQR(imgData.data, imgData.width, imgData.height, { inversionAttempts: 'dontInvert' });
              if (decoded && decoded.data) {
                handleDecodedValue(decoded.data);
                return;
              }
            }
            rafRef.current = requestAnimationFrame(tick);
          };
          rafRef.current = requestAnimationFrame(tick);
        }).catch(() => {
          setStatusMsg('No se pudo iniciar la vista de cámara.');
          stopCamera();
        });
      }, 60);
    } catch {
      setStatusMsg('Permiso de cámara denegado o sin cámara disponible. Usa «Subir imagen QR» o el código.');
    }
  }

  function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMsg('Leyendo código QR de la imagen...');
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, c.width, c.height);
        const decoded = jsQR(imgData.data, imgData.width, imgData.height);
        if (decoded && decoded.data) {
          handleDecodedValue(decoded.data);
        } else {
          setStatusMsg('No se detectó ningún código QR legible en esa imagen.');
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function handleManualSubmit(e) {
    e.preventDefault();
    if (!manualCode.trim()) return;
    handleDecodedValue(manualCode.trim());
  }

  if (!open) return null;

  return (
    <div class="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div class="modal-card share-modal-card">
        <div class="modal-head">
          <div>
            <h2>Escanear QR del producto</h2>
            <small class="muted">Comprueba el envase con la cámara, sube una foto del QR o prueba un código.</small>
          </div>
          <button type="button" class="icon-btn" onClick={onClose} aria-label="Cerrar">✕</button>
        </div>

        {foundProduct ? (
          <div class="qr-found-box">
            <span class="tag tag-petrol">Producto verificado en VeriSol</span>
            <div class="qr-found-row">
              {foundProduct.imageUrl && <img src={foundProduct.imageUrl} alt={foundProduct.name} />}
              <div>
                <h3>{foundProduct.name}</h3>
                <p class="muted">{foundProduct.spf} · {foundProduct.scenario}</p>
                <p style={{ marginTop: '6px', fontSize: '0.86rem' }}>{foundProduct.does?.[0]}</p>
              </div>
            </div>
            <div class="action-row" style={{ marginTop: '14px' }}>
              <button type="button" class="btn btn-primary btn-sm" onClick={() => { onSelectProduct(foundProduct.id); onClose(); }}>
                Ver ficha completa
              </button>
              <button type="button" class="btn btn-secondary btn-sm" onClick={() => { onOpenShareCard(foundProduct.id); onClose(); }}>
                Ver tarjeta compartible
              </button>
              <button type="button" class="btn btn-outline btn-sm" onClick={() => { setFoundProduct(null); setStatusMsg(''); }}>
                Escanear otro
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div class="qr-cam-stage">
              {cameraActive ? (
                <>
                  <video ref={videoRef} class="qr-video" muted playsInline />
                  <div class="qr-reticle" aria-hidden="true" />
                  <canvas ref={canvasRef} style={{ display: 'none' }} />
                </>
              ) : (
                <div class="qr-cam-placeholder">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
                    <path d="M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3" />
                    <rect x="8" y="8" width="8" height="8" rx="1" />
                  </svg>
                  <p>Apunta al código QR del envase solar</p>
                  <div class="action-row" style={{ marginTop: '6px', justifyContent: 'center' }}>
                    <button type="button" class="btn btn-primary btn-sm" onClick={startCamera}>Abrir cámara</button>
                    <label class="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                      Subir foto QR
                      <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {cameraActive && (
              <div class="action-row" style={{ marginTop: '10px', justifyContent: 'space-between' }}>
                <small class="muted">Enfoca el QR dentro del recuadro…</small>
                <button type="button" class="btn btn-outline btn-sm" onClick={stopCamera}>Detener cámara</button>
              </div>
            )}

            {statusMsg && <p class="live-status" style={{ marginTop: '10px' }}>{statusMsg}</p>}
            {lastRaw && !foundProduct && <small class="muted">Leído: {lastRaw}</small>}

            <form onSubmit={handleManualSubmit} class="qr-manual-row">
              <input
                type="text"
                value={manualCode}
                onInput={(e) => setManualCode(e.target.value)}
                placeholder="O escribe código / enlace (ej. P-01, ISDIN, Heliocare…)"
              />
              <button type="submit" class="btn btn-outline btn-sm">Buscar</button>
            </form>

            <div class="qr-quick-demo">
              <span class="scan-label" style={{ marginBottom: '6px' }}>Simular escaneo rápido</span>
              <div class="filter-pills">
                {products.slice(0, 6).map((p) => (
                  <button key={p.id} type="button" class="filter-pill" onClick={() => handleDecodedValue(p.id)}>
                    {p.id} · {p.companyName || p.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
