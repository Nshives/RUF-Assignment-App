import { useState, useEffect } from "react"
// Import the client we just made
// @ts-ignore: module has no declaration file
import { supabase } from "./supabaseClient"

function App() {
  const [selectedColor, setSelectedColor] = useState<string>("#EF4444") 
  
  // TS CHANGE: We must explicitly tell React this is an array of strings
  const [squares, setSquares] = useState<string[]>([])
  
  const [menuIsOpen, setMenuIsOpen] = useState<boolean>(true)

  const PRESET_COLORS = [
    "#EF4444", "#F59E0B", "#FCD34D", "#10B981", 
    "#3B82F6", "#6366F1", "#8B5CF6", "#EC4899", 
    "#111827", "#6B7280",
  ]

  // 1. RUN ON LOAD: Fetch existing squares from the database
  useEffect(() => {
    getSquares()
  }, [])

  async function getSquares() {
    // Select all rows from the 'squares' table
    const { data } = await supabase.from("squares").select()
    
    if (data) {
      // TS note: Supabase returns objects { id: 1, color: "red" }
      // We map that down to just a simple list of strings ["red"]
      // We use 'row: any' here to keep it simple, otherwise we'd need a Database Interface
      const cleanList = data.map((row: any) => row.color)
      setSquares(cleanList)
    }
  }

  async function handleAddItem() {
    console.log("Attempting to send color:", selectedColor)

    // 1. Try to insert
    const { data, error } = await supabase
      .from("squares")
      .insert([{ color: selectedColor }])
      .select()

    // 2. CHECK FOR ERRORS
    if (error) {
      console.error("Supabase Error:", error)
      alert("DATABASE ERROR: " + error.message + "\n\nCheck the Console for details.")
    } else {
      console.log("Success!", data)
      setMenuIsOpen(false)
      getSquares()
    }
  }

  return (
    <div className="min-h-screen w-full bg-white">

      {/* HEADER */}
      <div className="fixed top-0 left-0 w-full bg-white border-b border-gray-100 py-3 z-10">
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
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-2xl text-center max-w-sm w-full">
            
            <h2 className="text-xl text-gray-900 font-bold mb-2">Assignment Complete!</h2>
            <p className="mb-6 text-gray-500 text-sm">Pick a color to mark your progress.</p>

            <div className="flex flex-col gap-6">
              
              <div className="flex flex-wrap justify-center gap-3">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${
                      selectedColor === color ? "border-black scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <button
                className="bg-black hover:bg-gray-800 text-white font-bold py-3 rounded transition-all mt-2"
                onClick={handleAddItem}
              >
                Add Square
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default App