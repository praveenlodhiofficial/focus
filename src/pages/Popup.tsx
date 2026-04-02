import { useEffect } from "react";

export default function () {
  useEffect(() => {
    console.log("Hello from the popup!");
  }, []);

  return (
    <div className="text-white h-full p-2 ">
      <h1 className="text-2xl text-center uppercase items-center w-full font-bold">Foco</h1>
      <div className="border border-zinc-700 my-2"/>
      <div className="text-lg flex items-center justify-between">
        <h3>Focus Mode</h3>
        
      </div>
    </div>
  );
}
