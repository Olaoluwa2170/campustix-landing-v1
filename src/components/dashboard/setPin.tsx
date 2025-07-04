import { Check, X } from "lucide-react"
import type React from "react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { Dispatch } from "react"
import useAxiosPrivate from "../hooks/useAxiosPrivate"
import { toast } from "../ui/use-toast"

type SetPinT = {
    open: boolean;
    setOpen: Dispatch<React.SetStateAction<boolean>>;
}

// Uncomment this if you want to use the component with props
export function SetPinDialog({open, setOpen}: SetPinT) {
// export function SetPinDialog() {
  // const [open, setOpen] = useState(true)
  const [pin, setPin] = useState<string>("")
  const [confirmPin, setConfirmPin] = useState<string>("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isValid, setIsValid] = useState(false)
  const axiosPrivate = useAxiosPrivate()

  // Validate form whenever pin or confirmPin changes
  useEffect(() => {
    // Check if both PINs are fully entered (6 digits) and they match
    setIsValid(pin.length === 6 && confirmPin.length === 6 && pin === confirmPin)
    
    // Clear error if user is typing in either field
    if (error && (pin.length < 6 || confirmPin.length < 6)) {
      setError("")
    }
  }, [pin, confirmPin, error])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    if (pin.length !== 6) {
      setError("PIN must be exactly 6 digits")
      return
    }

    if (pin !== confirmPin) {
      setError("PINs do not match")
      return
    }

    setLoading(true)
    
    try {
      // Send PIN to server
      await axiosPrivate.post("/api/auth/set-pin", { pin });
      
      // PIN successfully set
      setSuccess(true)
      toast({
        title: "PIN set successfully",
        description: "Your 6-digit PIN has been set and is ready to use.",
      })

      // Reset form after 1.5 seconds
      setTimeout(() => {
        setOpen(false)
        // Reset the form after dialog closes
        setTimeout(() => {
          setPin("")
          setConfirmPin("")
          setError("")
          setSuccess(false)
        }, 300)
      }, 1500)
    } catch (error) {
      setError("Failed to set PIN. Please try again.")
      console.error("Error setting PIN:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Set PIN</DialogTitle>
          <DialogDescription>Please set a 6-digit PIN to secure your account.</DialogDescription>
        </DialogHeader>
        {success ? (
          <div className="flex flex-col items-center justify-center py-6 space-y-2">
            <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <p className="text-center font-medium text-green-600">PIN set successfully!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6 py-4">
              <div className="grid gap-2">
                <Label htmlFor="pin">Enter PIN</Label>
                <div className="flex justify-center">
                  <InputOTP
                    id="pin"
                    maxLength={6}
                    value={pin}
                    onChange={(value) => setPin(value)}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirmPin">Confirm PIN</Label>
                <div className="flex justify-center">
                  <InputOTP
                    id="confirmPin"
                    maxLength={6}
                    value={confirmPin}
                    onChange={(value) => setConfirmPin(value)}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>
              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm">
                  <X className="h-4 w-4" />
                  <span>{error}</span>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={loading || !isValid}
                className={loading ? "opacity-70 cursor-not-allowed" : ""}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Setting PIN...
                  </span>
                ) : (
                  "Set PIN"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}