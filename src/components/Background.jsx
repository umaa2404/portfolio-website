function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute w-96 h-96 bg-violet-700 rounded-full blur-[160px] opacity-25 top-0 left-0 animate-pulse"></div>

        <div className="absolute w-[500px] h-[500px] bg-fuchsia-600 rounded-full blur-[180px] opacity-20 bottom-0 right-0 animate-pulse"></div>

        <div className="absolute w-72 h-72 bg-purple-500 rounded-full blur-[140px] opacity-20 top-1/2 left-1/2 -translate-x-1/2"></div>

      </div>
    </>
  );
}

export default Background;