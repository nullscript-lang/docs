export async function instantiateCompiler(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes);
  const { memory, allocate, release, compile_source } = instance.exports;

  return function compile(source) {
    const input = new TextEncoder().encode(source);
    const inputPointer = allocate(input.length);
    new Uint8Array(memory.buffer, inputPointer, input.length).set(input);
    const packed = BigInt.asUintN(
      64,
      compile_source(inputPointer, input.length),
    );
    release(inputPointer, input.length);

    const outputPointer = Number(packed >> 32n);
    const outputLength = Number(packed & 0xffffffffn);
    const output = new TextDecoder().decode(
      new Uint8Array(memory.buffer, outputPointer, outputLength),
    );
    release(outputPointer, outputLength);
    return JSON.parse(output);
  };
}
