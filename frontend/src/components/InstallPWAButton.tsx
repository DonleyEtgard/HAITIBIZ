import { useState } from 'react';
import { usePwaInstall } from '../hooks/usePwaInstall';

const isAppleMobile = () => {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
};

const InstallPWAButton = () => {
  const { deferredPrompt, isInstalled, promptInstall } = usePwaInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    if (isInstalled) return;
    if (deferredPrompt) {
      try {
        await promptInstall();
      } catch (error) {
        console.error('Error al instalar PWA:', error);
        setGuideOpen(true);
      }
      return;
    }
    // Safari on iOS has no beforeinstallprompt. Other browsers can still add
    // the site to their home screen from their browser menu.
    setGuideOpen(true);
  };

  const shareLink = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'HAITIBIZ ERP', url });
        return;
      } catch (error) {
        if ((error as DOMException).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('Copia este enlace para compartir la aplicación:', url);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        disabled={isInstalled}
        className="hover:text-emerald-300 transition bg-transparent border-none p-0 text-inherit font-inherit cursor-pointer disabled:cursor-default"
        title={isInstalled ? 'La aplicación ya está instalada' : 'Instalar o agregar HAITIBIZ a la pantalla de inicio'}
      >
        {isInstalled ? 'App Instalada ✓' : 'Descargar app'}
      </button>

      {guideOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 p-4" role="presentation" onClick={() => setGuideOpen(false)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            className="w-full max-w-md rounded-xl bg-white p-6 text-gray-900 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="pwa-install-title" className="mb-3 text-lg font-semibold">Agregar HAITIBIZ a tu dispositivo</h2>
            {isAppleMobile() ? (
              <p className="mb-4 text-sm leading-6">
                En Safari, toca <strong>Compartir</strong> (el cuadrado con la flecha hacia arriba),
                desplázate por las opciones y elige <strong>Agregar a pantalla de inicio</strong>.
                Luego toca <strong>Agregar</strong>.
              </p>
            ) : (
              <p className="mb-4 text-sm leading-6">
                Abre el menú de tu navegador y elige <strong>Instalar aplicación</strong> o
                <strong> Agregar a pantalla de inicio</strong>. En algunos navegadores esta opción
                aparece como “Crear acceso directo”.
              </p>
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={shareLink} className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100">
                {copied ? 'Enlace copiado' : 'Compartir enlace'}
              </button>
              <button type="button" onClick={() => setGuideOpen(false)} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700">
                Cerrar
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
};

export default InstallPWAButton;
