import { useState } from "react";
import { parseExpression } from "./parser";
import ExpressionTree from "./ExpressionTree";
import "./index.css";

function App() {
  const [expr, setExpr] = useState("");
  const [tree, setTree] = useState(null);

  const handleClick = () => {
    try {
      const t = parseExpression(expr);
      setTree(null);     // limpiamos el árbol previo para evitar conflictos
      setTimeout(() => setTree(t), 10);  // montar árbol nuevo después
    } catch {
      alert("Error en la expresión");
    }
  };

  const handleClear = () => {
    setExpr("");      // limpia input
    setTree(null);    // desmonta completamente el árbol y sus líneas
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Árbol de Expresiones</h1>

        <input
          className="input"
          type="text"
          placeholder="Ej: (3+4)*2"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
        />

        <button className="btn" onClick={handleClick}>
          Crear Árbol
        </button>

        <button className="btn-clear" onClick={handleClear}>
          Limpiar
        </button>
      </div>

      {tree && (
        <div className="tree-background">
          <ExpressionTree node={tree} />
        </div>
      )}
    </div>
  );
}

export default App;
