import { instantiateCompiler } from "./instantiate.js";
import wasmUrl from "./nullscript.wasm?url";

let loading;

export function loadCompiler() {
  loading ??= fetch(wasmUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`The compiler could not be loaded (${response.status}).`);
      }
      return response.arrayBuffer();
    })
    .then((bytes) => instantiateCompiler(bytes))
    .catch((error) => {
      loading = undefined;
      throw error;
    });
  return loading;
}
