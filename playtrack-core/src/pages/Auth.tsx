import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Gamepad2 } from "lucide-react";
import { z } from "zod";

const usernameSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registerSchema = usernameSchema.extend({
  username: z.string().min(3, "Username must be at least 3 characters").max(20),
});

export default function Auth() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, register, user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const defaultTab = searchParams.get("mode") === "register" ? "register" : "login";

  // Redirect if already logged in
  if (user) {
    navigate("/");
    return null;
  }

  // const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   setIsLoading(true);
  //   setErrors({});

  //   const formData = new FormData(e.currentTarget);
  //   const data = {
  //     username: formData.get("username") as string,
  //     password: formData.get("password") as string,
  //   };

  //   try {
  //     usernameSchema.parse(data);
  //     await login(data.username, data.password);
  //     navigate("/");
  //   } catch (error) {
  //     if (error instanceof z.ZodError) {
  //       const fieldErrors: Record<string, string> = {};
  //       error.errors.forEach((err) => {
  //         if (err.path[0]) fieldErrors[err.path[0].toString()] = err.message;
  //       });
  //       setErrors(fieldErrors);
  //     }
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  console.log("🔹 handleLogin called");
  e.preventDefault();
  setIsLoading(true);
  setErrors({});

  const formData = new FormData(e.currentTarget);
  const data = {
    username: formData.get("username") as string,
    password: formData.get("password") as string,
  };

  console.log("📄 Form data collected:", data);

  try {
    console.log("🔹 Validating username schema...");
    usernameSchema.parse(data);
    console.log("✅ Validation passed, attempting login...");

    const response = await login(data.username, data.password);
    console.log("📦 login() response:", response);

    console.log("✅ Login successful, navigating to /");
    navigate("/");
  } catch (error) {
    console.error("❌ Error during login:", error);

    if (error instanceof z.ZodError) {
      console.log("⚠️ Validation errors detected");
      const fieldErrors: Record<string, string> = {};
      error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
          console.log(`Field error - ${err.path[0]}: ${err.message}`);
        }
      });
      setErrors(fieldErrors);
    }
  } finally {
    setIsLoading(false);
    console.log("🔹 Loading state reset");
  }
};


  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = {
      username: formData.get("username") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    try {
      registerSchema.parse(data);
      await register(data.username, data.email, data.password);
      navigate("/");
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) fieldErrors[err.path[0].toString()] = err.message;
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Gamepad2 className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
            GameVault
          </h1>
        </div>

        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="shadow-card border-border">
              <CardHeader>
                <CardTitle>Welcome back</CardTitle>
                <CardDescription>Login to your account to continue</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-username">Username</Label>
                    <Input
                      id="login-username"
                      name="username"
                      type="text"
                      placeholder="gamer123"
                      required
                      className="bg-secondary border-border"
                    />
                    {errors.username && <p className="text-sm text-destructive">{errors.username}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input
                      id="login-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      required
                      className="bg-secondary border-border"
                    />
                    {errors.password && (
                      <p className="text-sm text-destructive">{errors.password}</p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full gradient-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Logging in..." : "Login"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card className="shadow-card border-border">
              <CardHeader>
                <CardTitle>Create account</CardTitle>
                <CardDescription>Sign up to start building your game library</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-username">Username</Label>
                    <Input
                      id="register-username"
                      name="username"
                      type="text"
                      placeholder="gamer123"
                      required
                      className="bg-secondary border-border"
                    />
                    {errors.username && (
                      <p className="text-sm text-destructive">{errors.username}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="bg-secondary border-border"
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">Password</Label>
                    <Input
                      id="register-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      required
                      className="bg-secondary border-border"
                    />
                    {errors.password && (
                      <p className="text-sm text-destructive">{errors.password}</p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full gradient-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating account..." : "Sign Up"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
