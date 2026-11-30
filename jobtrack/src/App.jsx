import { Route, Routes } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import PublicRoute from "@/components/PublicRoute";
import ApplicationsRoutes from "@/components/ApplicationsRoutes";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isFirebaseConfigured } from "@/lib/firebase";

// Friendly notice shown until the .env file is filled in
function SetupNotice() {
  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <Card>
        <CardHeader><CardTitle>Firebase is not configured</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Copy <code>.env.example</code> to <code>.env</code>, add your Firebase keys, then restart <code>npm run dev</code>.</p>
        </CardContent>
      </Card>
    </main>
  );
}

export default function App() {
  if (!isFirebaseConfigured) return <SetupNotice />;

  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        {/* Only for signed-out users */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Only for signed-in users: "/", "/new", "/application/:id" */}
        <Route element={<ProtectedRoute />}>
          <Route path="/*" element={<ApplicationsRoutes />} />
        </Route>
      </Routes>
    </div>
  );
}
