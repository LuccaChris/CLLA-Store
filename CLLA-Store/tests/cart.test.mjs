import assert from "node:assert/strict";
import test from "node:test";
import { addItem, cartTotal, setQuantity } from "../src/store/cart.ts";

const phone = { id: "phone", name: "Celular", priceInCents: 250099 };
const other = { id: "other", name: "Outro celular", priceInCents: 319950 };

test("item único: adiciona uma unidade e calcula o total em centavos", () => {
  const result = addItem([], phone);
  assert.deepEqual(result, [{ ...phone, quantity: 1 }]);
  assert.equal(cartTotal(result), 250099);
});

test("múltiplos itens: soma linhas distintas e agrupa produto repetido", () => {
  const result = addItem(addItem(addItem([], phone), other), phone);
  assert.equal(result.length, 2);
  assert.equal(result[0].quantity, 2);
  assert.equal(cartTotal(result), 820148);
});

test("alterar quantidade atualiza o total sem alterar a lista anterior", () => {
  const original = addItem([], phone);
  const result = setQuantity(original, phone.id, 3);
  assert.equal(cartTotal(result), 750297);
  assert.equal(original[0].quantity, 1);
});

test("quantidade zero remove só o item selecionado", () => {
  const original = addItem(addItem([], phone), other);
  assert.deepEqual(setQuantity(original, phone.id, 0), [{ ...other, quantity: 1 }]);
});

test("remover o último item zera o total", () => {
  const result = setQuantity(addItem([], phone), phone.id, 0);
  assert.deepEqual(result, []);
  assert.equal(cartTotal(result), 0);
});

test("quantidades inválidas não criam subtotais negativos ou fracionários", () => {
  const original = addItem([], phone);
  for (const quantity of [-1, 0.5, NaN, Infinity]) {
    assert.deepEqual(setQuantity(original, phone.id, quantity), original);
  }
});
