// "use client";

// import { useState } from "react";

// export default function TestAPIPage() {
//   const [result, setResult] = useState<any>(null);
//   const [loading, setLoading] = useState(false);

//   const testCheckoutAPI = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch("/api/checkout", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ photoId: "test-123", price: 199 }),
//       });
      
//       const text = await response.text();
//       let data;
//       try {
//         data = JSON.parse(text);
//       } catch {
//         data = { raw: text.substring(0, 200) + "..." };
//       }
      
//       setResult({
//         status: response.status,
//         ok: response.ok,
//         headers: Object.fromEntries(response.headers.entries()),
//         data,
//       });
//     } catch (error: any) {
//       setResult({ error: error.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const testServer = async () => {
//     const res = await fetch("/");
//     const text = await res.text();
//     setResult({ 
//       server: "Homepage loaded", 
//       isHTML: text.includes("<!DOCTYPE"),
//       length: text.length 
//     });
//   };

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-6">API Test Page</h1>
      
//       <div className="space-y-4 mb-8">
//         <button
//           onClick={testServer}
//           className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
//         >
//           Test Server
//         </button>
        
//         <button
//           onClick={testCheckoutAPI}
//           disabled={loading}
//           className="px-4 py-2 bg-green-600 rounded hover:bg-green-700 disabled:opacity-50 ml-4"
//         >
//           {loading ? "Testing..." : "Test Checkout API"}
//         </button>
//       </div>
      
//       {result && (
//         <div className="bg-gray-900 p-4 rounded">
//           <pre className="whitespace-pre-wrap text-sm">
//             {JSON.stringify(result, null, 2)}
//           </pre>
//         </div>
//       )}
//     </div>
//   );
// }