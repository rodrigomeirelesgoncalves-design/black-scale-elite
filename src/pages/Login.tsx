import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("admin@agencycrm.local");
  const [password, setPassword] = useState("admin123");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
      <Card className="w-full max-w-md bg-slate-900 border-slate-800">
        <CardHeader><CardTitle>Login CRM da Agência</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
          <Button className="w-full" onClick={onLogin}>Entrar</Button>
          <p className="text-xs text-slate-400">Credencial demo: admin@agencycrm.local / admin123</p>
        </CardContent>
      </Card>
    </div>
  );
}
