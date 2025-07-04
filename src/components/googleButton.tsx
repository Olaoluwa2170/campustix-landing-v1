import { Button } from "./ui/button";

const GoogleButton = ({
  type = "signup"
}:{
  type?: string
}) => {
  const googleSignIn = () => {
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/auth/google/redirect?action=${type === "signup" ? "signup" : "login"}`;
  };
  return (
    <div className="space-y-4">
      <Button
        className="w-full bg-transparent border-gray-200 shadow-sm rounded-lg hover:bg-transparent/10 border items-center justify-center gap-5 flex px-2 lg:px-5"
        onClick={googleSignIn}
      >
        <img
          src={"/Googleicon.png"}
          alt="google icon"
          width={0}
          height={0}
          className="w-5 h-5 shrink-0"
        />
        <p className="text-black font-medium text-xs lg:text-sm">
          {type === "signup" ? "Sign up with Google" : "Login with Google"}
        </p>
      </Button>
    </div>
  );
};

export default GoogleButton;
