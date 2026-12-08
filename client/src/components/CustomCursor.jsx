import { useEffect, useRef } from "react";


function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return; 
    document.body.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      const hot = e.target.closest?.("a,button,input,[role=button],.cursor-pointer");
      ring.current?.setAttribute("data-hot", hot ? "1" : "0");
    };
    const down = () => ring.current?.setAttribute("data-down", "1");
    const up = () => ring.current?.setAttribute("data-down", "0");
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring"><i /></div>
      <div ref={dot} className="cursor-dot"><i /></div>
    </>
  );
}

export default CustomCursor;