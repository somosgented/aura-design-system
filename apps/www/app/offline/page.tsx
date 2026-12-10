"use client";

import { ReloadIcon } from "@radix-ui/react-icons";

import { Button } from "@/components/ui/Button";
import { WrapperContainer } from "@/components/ui/Wrapper";

export default function OfflinePage() {
  return (
    <main className="flex flex-1 items-center bg-gray-1">
      <div className="pad w-full">
        <WrapperContainer container="smash">
          <div className="flex flex-col items-center gap-1.5 text-center">
            <h1 className="h2 m-0 text-balance text-gray-12">Sin conexión</h1>
            <p className="m-0 max-w-40 text-pretty text-gray-11">
              No hay red ahora. Revisa tu conexión e inténtalo de nuevo.
            </p>
            <div className="mt-1">
              <Button
                type="button"
                onClick={() => {
                  window.location.reload();
                }}
              >
                <span className="inline-flex items-center gap-0.5">
                  <ReloadIcon className="icon" />
                  Reintentar
                </span>
              </Button>
            </div>
          </div>
        </WrapperContainer>
      </div>
    </main>
  );
}
