import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { AtSign, Lock, Eye, EyeOff, User, Loader2, AlertCircle } from "lucide-react";

export function AuthForm({ mode, setMode }: { mode: "login" | "register" | "recover", setMode: (mode: "login" | "register" | "recover") => void }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  React.useEffect(() => {
    if (serverError) {
      const timer = setTimeout(() => {
        setServerError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [serverError]);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Real-time validation
    if (name === "email") {
      if (value && !validateEmail(value)) {
        setErrors((prev) => ({ ...prev, email: "Please enter a valid email address." }));
      } else {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.email;
          return newErrors;
        });
      }
    }
    
    if (name === "confirmPassword" || (name === "password" && mode === "register")) {
      const confirmVal = name === "confirmPassword" ? value : formData.confirmPassword;
      const passVal = name === "password" ? value : formData.password;
      if (confirmVal && passVal !== confirmVal) {
        setErrors((prev) => ({ ...prev, confirmPassword: "Passwords do not match." }));
      } else {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.confirmPassword;
          return newErrors;
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    // Final validation before submit
    const newErrors: Record<string, string> = {};
    if (!formData.email || !validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (mode !== "recover" && !formData.password) {
      newErrors.password = "Password is required.";
    }
    if (mode === "register") {
      if (!formData.name) newErrors.name = "First Name is required.";
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (formData.password === "error") {
            reject(new Error(mode === "login" ? "Invalid credentials" : "Email already registered"));
          } else {
            resolve(true);
          }
        }, 1500);
      });
      
      setIsSuccess(true);
      // In a real app we would redirect after this
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    if (mode === "recover") {
      return (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <div className="w-16 h-16 bg-accent-primary/20 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-text-primary mb-2">
            Reset Link Sent!
          </h2>
          <p className="text-text-secondary mb-6">
            If an account exists for {formData.email}, you will receive a password reset link shortly.
          </p>
          <Button onClick={() => { setIsSuccess(false); setMode("login"); setFormData({...formData, password: ""}); }} variant="outline" className="w-full">
            Back to Login
          </Button>
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="w-16 h-16 bg-accent-primary/20 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Welcome{mode === "register" ? "" : " back"}, {formData.name || formData.email.split("@")[0]}!
        </h2>
        <p className="text-text-secondary">
          Redirecting to your dashboard...
        </p>
      </motion.div>
    );
  }

  const shakeAnimation = {
    x: [-5, 5, -5, 5, 0],
    transition: { duration: 0.3 }
  };

  return (
    <div className="relative w-full">
      <AnimatePresence mode="popLayout">
        {serverError && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute -top-16 left-0 right-0 bg-bg-secondary border-l-4 border-accent-danger text-white px-4 py-3 rounded shadow-lg flex items-start gap-3 z-50"
          >
            <AlertCircle className="w-5 h-5 text-accent-danger shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">{serverError}</p>
            </div>
            <button onClick={() => setServerError(null)} className="text-text-muted hover:text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: mode === "login" ? 20 : -20 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-4"
          >
            {mode === "register" && (
              <motion.div animate={errors.name ? shakeAnimation : {}} className="relative">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <Input
                    name="name"
                    placeholder="First Name"
                    className="pl-10"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                {errors.name && <p className="text-accent-danger text-xs mt-1 absolute -bottom-5">{errors.name}</p>}
              </motion.div>
            )}

            <motion.div animate={errors.email ? shakeAnimation : {}} className="relative">
              <div className="relative">
                <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <Input
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="pl-10"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              {errors.email && <p className="text-accent-danger text-xs mt-1 absolute -bottom-5">{errors.email}</p>}
            </motion.div>

            {mode !== "recover" && (
              <motion.div animate={errors.password ? shakeAnimation : {}} className="relative pt-1 pl-0">
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <Input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="pl-10 pr-10"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-accent-danger text-xs mt-1 absolute -bottom-5">{errors.password}</p>}
              </motion.div>
            )}

            {mode === "register" && (
              <motion.div animate={errors.confirmPassword ? shakeAnimation : {}} className="relative pt-2 pl-0">
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <Input
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    className="pl-10 pr-10"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
                {errors.confirmPassword && <p className="text-accent-danger text-xs mt-1 absolute -bottom-5">{errors.confirmPassword}</p>}
              </motion.div>
            )}

            {mode === "login" && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode("recover");
                    setErrors({});
                    setServerError(null);
                  }}
                  className="text-sm font-medium text-text-secondary hover:text-accent-primary underline-offset-4 hover:underline transition-colors"
                >
                  Forgot password?
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="pt-4">
          <Button type="submit" disabled={isLoading} className="w-full text-base">
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : mode === "login" ? (
              "Sign In"
            ) : mode === "recover" ? (
              "Send Reset Link"
            ) : (
              "Create Account"
            )}
          </Button>
        </div>
      </form>

      <div className="mt-6 text-center text-sm text-text-secondary">
        {mode === "login" ? (
          <>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setErrors({});
                setServerError(null);
              }}
              className="font-medium text-accent-primary hover:underline underline-offset-4"
            >
              Create one
            </button>
          </>
        ) : mode === "recover" ? (
          <>
            Remember your password?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrors({});
                setServerError(null);
              }}
              className="font-medium text-accent-primary hover:underline underline-offset-4"
            >
              Sign in
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrors({});
                setServerError(null);
              }}
              className="font-medium text-accent-primary hover:underline underline-offset-4"
            >
              Sign in
            </button>
          </>
        )}
      </div>
    </div>
  );
}
