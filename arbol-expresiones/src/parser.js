let globalId = 0;

export function parseExpression(expr) {
  const operators = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2
  };

  function isOperator(c) {
    return operators.hasOwnProperty(c);
  }

  function precedence(op) {
    return operators[op];
  }

  function createNode(value, left = null, right = null) {
    return {
      id: globalId++,
      value,
      left,
      right
    };
  }

  const values = [];
  const ops = [];

  function applyOp() {
    const op = ops.pop();
    const right = values.pop();
    const left = values.pop();
    values.push(createNode(op, left, right));
  }

  // ---- NUEVO: convertir multiplicaciones implícitas ----
  function addImplicitMultiplication(prev, curr) {
    if (!prev) return false;

    const prevIsNum = /\d/.test(prev);
    const currIsNum = /\d/.test(curr);

    // 2(3) → *
    if (prevIsNum && curr === "(") return true;

    // )( → *
    if (prev === ")" && curr === "(") return true;

    // )3 → *
    if (prev === ")" && currIsNum) return true;

    return false;
  }

  let cleaned = "";
  for (let i = 0; i < expr.length; i++) {
    const current = expr[i];
    const prev = cleaned[cleaned.length - 1];

    if (addImplicitMultiplication(prev, current)) {
      cleaned += "*";
    }

    cleaned += current;
  }

  expr = cleaned;

  // ---- PARSER NORMAL (con multiplicación implícita ya insertada) ----

  let i = 0;
  while (i < expr.length) {
    let c = expr[i];

    if (c === " ") { i++; continue; }

    if (!isNaN(c)) {
      let num = "";
      while (i < expr.length && !isNaN(expr[i])) {
        num += expr[i++];
      }
      values.push(createNode(num));
      continue;
    }

    if (c === "(") ops.push(c);
    else if (c === ")") {
      while (ops.length && ops[ops.length - 1] !== "(") applyOp();
      ops.pop();
    }
    else if (isOperator(c)) {
      while (
        ops.length &&
        ops[ops.length - 1] !== "(" &&
        precedence(ops[ops.length - 1]) >= precedence(c)
      ) applyOp();

      ops.push(c);
    }

    i++;
  }

  while (ops.length) applyOp();

  return values.pop();
}
