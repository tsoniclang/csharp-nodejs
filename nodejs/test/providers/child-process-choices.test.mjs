import assert from "node:assert/strict";
import test from "node:test";
import { csharpNullableTargetType } from "@tsonic/target-csharp/provider";
import {
  nodeChildProcessClassPropertyTargetMembers, nodeChildProcessExports, nodeChildProcessOptionsTarget,
} from "../../../dist/provider/modules/child-process.js";

for (const js of [false, true]) {
  test(`spawn options bind the declared process types on the ${js ? "JS" : "native"} surface`, () => {
    const { type, input, stdio } = nodeChildProcessOptionsTarget(js);
    assert.equal(type.id, "Tsonic.CSharp.Node.SpawnSyncOptions`2");
    assert.deepEqual(type.typeArguments, [csharpNullableTargetType(input), stdio]);
    assert.equal(input.id, js ? "Tsonic.CSharp.Node.SpawnInput" : "Tsonic.CSharp.Node.Buffer");
    if (js) {
      assert.equal(stdio.id, "Tsonic.CSharp.Js.JSArray`1");
      assert.equal(input.csharpSpecialType, "union");
      assert.equal(input.csharpValueType, true);
      assert.equal(input.csharpAbsorbsNullish, true);
    } else assert.equal(stdio.kind, "array");
    const descriptor = js ? stdio.typeArguments[0] : stdio.element;
    assert.equal(descriptor.id, "Tsonic.CSharp.Node.SpawnDescriptor");
    assert.equal(descriptor.csharpSpecialType, "union");
    assert.equal(descriptor.csharpValueType, true);
    assert.equal(descriptor.csharpAbsorbsNullish, true);
    const members = nodeChildProcessClassPropertyTargetMembers(js);
    const bytes = members.find(row => row.memberName === "input");
    const streams = members.find(row => row.memberName === "stdio");
    assert.deepEqual(bytes.member.returnType, csharpNullableTargetType(input));
    assert.deepEqual(streams.member.returnType, csharpNullableTargetType(stdio));
    const options = nodeChildProcessExports(js).find(entry => entry.name === "SpawnSyncOptionsWithBufferEncoding");
    assert.deepEqual(options.members.find(member => member.name === "input").type, bytes.providerType);
    assert.deepEqual(options.members.find(member => member.name === "stdio").type, streams.providerType);
    if (js) assert.deepEqual(bytes.providerType.types.map(arm => arm.exportName ?? arm.name), ["Buffer", "Uint8Array"]);
    else {
      assert.equal(bytes.providerType.kind, "provider-ref");
      assert.equal(bytes.providerType.exportName, "Buffer");
    }
    assert.deepEqual(streams.providerType.elementType.types.slice(3).map(arm => arm.value), ["pipe", "ignore", "inherit"]);
  });
}
