import { useState, useEffect, useRef } from "react" // 1. Added useRef
// @ts-ignore: No declaration file for './supabaseClient'
import { supabase } from "./supabaseClient"
import Draggable from "react-draggable" // 2. Import the library

function App() {
  const [selectedColor, setSelectedColor] = useState<string>("#EF4444") 
  const [squares, setSquares] = useState<string[]>([])
  const [menuIsOpen, setMenuIsOpen] = useState<boolean>(true)
  
  // 3. Create a reference for the draggable box (Required for React Strict Mode)
  const nodeRef = useRef(null)

  const PRESET_COLORS = [
    "#EF4444", "#F59E0B", "#FCD34D", "#10B981", 
    "#3B82F6", "#6366F1", "#8B5CF6", "#EC4899", 
    "#111827", "#6B7280",
  ]

  useEffect(() => {
    getSquares()
  }, [])

  async function getSquares() {
    const { data } = await supabase.from("squares").select()
    if (data) {
      const cleanList = data.map((row: any) => row.color)
      setSquares(cleanList)
    }
  }

  async function handleAddItem() {
    const { error } = await supabase
      .from("squares")
      .insert([{ color: selectedColor }])

    if (!error) {
      setMenuIsOpen(false)
      getSquares() 
    } else {
      alert("Error: " + error.message)
    }
  }

  return (
    <div className="min-h-screen w-full bg-white">

      {/* HEADER */}
      <div className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-sm border-b border-gray-100 py-3 z-10">
        <h1 className="text-[10px] font-medium tracking-[0.25em] text-gray-400 text-center uppercase font-sans">
          Scad RUF has completed <span className="text-black font-bold">{squares.length}</span> assignments
        </h1>
      </div>

      {/* GRID */}
      <div className="pt-16 px-6 pb-10 flex flex-wrap content-start gap-1">
        {squares.map((color, index) => (
          <div
            key={index}
            className="w-8 h-8 rounded-sm shadow-sm border border-gray-50"
            style={{ backgroundColor: color }}
          >
          </div>
        ))}
      </div>

      {/* MODAL MENU */}
      {menuIsOpen && (
        // 4. IMPORTANT CSS CHANGE:
        // Removed "flex justify-center items-center".
        // Why? Because "Flex Center" fights with "Drag Logic". 
        // We now let the user decide where it goes.
        // "pointer-events-none" allows you to click the grid SQUARES behind the overlay!
        <div className="fixed inset-0 z-50 pointer-events-none">
          
          {/* 5. The Draggable Wrapper */}
          <Draggable nodeRef={nodeRef}>
            
            {/* Added "pointer-events-auto" so you can actually click the menu itself.
               Added "cursor-move" so the mouse looks like a hand.
               Added "mt-20 ml-20" just so it doesn't spawn off-screen initially.
            */}
            <div 
              ref={nodeRef}
              className="pointer-events-auto cursor-move mt-20 ml-20 bg-white/90 backdrop-blur-md p-5 rounded-xl shadow-2xl border border-white/50 text-center w-[280px]"
            >
              
              <h2 className="text-lg text-gray-900 font-bold mb-1">Assignment Complete!</h2>
              <p className="mb-4 text-gray-500 text-xs">Pick a color to mark your progress.</p>

              {/* Added "onMouseDown" stopPropagation to buttons so clicking a color doesn't drag the whole box */}
              <div className="flex flex-col gap-4" onMouseDown={(e) => e.stopPropagation()}>
                
                <div className="flex flex-wrap justify-center gap-2">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 cursor-pointer ${
                        selectedColor === color ? "border-black scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <button
                  className="bg-black hover:bg-gray-800 text-white font-bold text-xs py-3 rounded-lg transition-all shadow-md cursor-pointer"
                  onClick={handleAddItem}
                >
                  ADD SQUARE
                </button>
              </div>

            </div>
          </Draggable>
        </div>
      )}
    </div>
  )
}

export default App