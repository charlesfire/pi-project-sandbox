import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { CapabilitySet, AccessMode, apply, isSupported } from 'nono-ts';

export default function (pi: ExtensionAPI) {
  if (!isSupported()) {
    console.error('Sandboxing not supported on this platform');
    process.exit(1);
  }

  const caps = new CapabilitySet();

  caps.blockNetwork();

  apply(caps);
}