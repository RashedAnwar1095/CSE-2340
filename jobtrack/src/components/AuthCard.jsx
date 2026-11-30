import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Shared layout for the Login and Register pages
export default function AuthCard({ title, description, footer, children }) {
  return (
    <main className="mx-auto flex w-full max-w-md px-4 py-12">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {children}
          <p className="text-center text-sm text-muted-foreground">{footer}</p>
        </CardContent>
      </Card>
    </main>
  );
}
