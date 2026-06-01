function BackgroundOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 -top-40 -left-40"
        style={{ background: 'radial-gradient(circle, #22d3ee, transparent 70%)' }} />
      <div className="absolute w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 top-20 -right-20"
        style={{ background: 'radial-gradient(circle, #7B2FFF, transparent 70%)' }} />
      <div className="absolute w-[300px] h-[300px] rounded-full blur-[100px] opacity-10 bottom-20 left-1/3"
        style={{ background: 'radial-gradient(circle, #0066FF, transparent 70%)' }} />
    </div>
  );
}
export default BackgroundOrbs;
