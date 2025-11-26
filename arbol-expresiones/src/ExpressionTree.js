import { useEffect, useRef } from "react";
import "./index.css";

export default function ExpressionTree({ node }) {
  if (!node) return null;

  return (
    <div className="tree">
      <Node node={node} />
    </div>
  );
}

function Node({ node }) {
  const nodeRef = useRef();
  const lineLeftRef = useRef(null);
  const lineRightRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const LeaderLine = window.LeaderLine;
    if (!LeaderLine) return;

    let mounted = true;

    const parentElem = nodeRef.current;

    // LIMPIAR LÍNEAS ANTES DE CREAR NUEVAS
    if (lineLeftRef.current) {
      try { lineLeftRef.current.remove(); } catch {}
      lineLeftRef.current = null;
    }

    if (lineRightRef.current) {
      try { lineRightRef.current.remove(); } catch {}
      lineRightRef.current = null;
    }

    // crear líneas después de un pequeño delay
    timeoutRef.current = setTimeout(() => {
      if (!mounted) return;

      if (node.left) {
        const leftElem = document.getElementById(`node-${node.left.id}`);
        if (leftElem) {
          lineLeftRef.current = new LeaderLine(parentElem, leftElem, {
            color: "white",
            size: 3,
            path: "straight",
            startPlug: "disc",
            endPlug: "disc"
          });
        }
      }

      if (node.right) {
        const rightElem = document.getElementById(`node-${node.right.id}`);
        if (rightElem) {
          lineRightRef.current = new LeaderLine(parentElem, rightElem, {
            color: "white",
            size: 3,
            path: "straight",
            startPlug: "disc",
            endPlug: "disc"
          });
        }
      }
    }, 40);

    // resize seguro
    const onResize = () => {
      if (lineLeftRef.current) {
        try { lineLeftRef.current.position(); } catch {}
      }
      if (lineRightRef.current) {
        try { lineRightRef.current.position(); } catch {}
      }
    };

    window.addEventListener("resize", onResize);

    return () => {
      mounted = false;

      // cancelar timeout para que no intente dibujar mientras desmonta
      clearTimeout(timeoutRef.current);

      // quitar listener
      window.removeEventListener("resize", onResize);

      // eliminar líneas sin que explote
      if (lineLeftRef.current) {
        try { lineLeftRef.current.remove(); } catch {}
        lineLeftRef.current = null;
      }

      if (lineRightRef.current) {
        try { lineRightRef.current.remove(); } catch {}
        lineRightRef.current = null;
      }
    };
  }, [node]);

  return (
    <div className="node-container">
      <div
        id={`node-${node.id}`}
        ref={nodeRef}
        className="node"
      >
        {node.value}
      </div>

      <div className="children">
        {node.left && <Node node={node.left} />}
        {node.right && <Node node={node.right} />}
      </div>
    </div>
  );
}
