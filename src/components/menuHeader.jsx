import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { getUserSession, signOut } from "../api/neonAuth";


const useUserData = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const result = await getUserSession();

      if (result.error) {
        setError(result.error);
      } else {
        setUserData(result.data);
      }

      setIsLoading(false);
    };

    loadUser();
  }, []);

  return { userData, setUserData, error, isLoading };
};

const MenuHeaderPageAuth = ({ authState, isUserMenuOpen, onUserMenuOpenChange }) => {
  const { pathname } = useLocation();
  const { userData, setUserData } = useUserData();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const userName = userData?.user?.name ?? userData?.session?.user?.name;

  const handleSignOut = async () => {
    setSignOutError("");
    setIsSigningOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        setSignOutError(error.message);
        return;
      }

      setUserData(null);
      onUserMenuOpenChange(false);
    } finally {
      setIsSigningOut(false);
    }
  };

  if (userName) {
    const userNameForExibition = userName.charAt(0).toUpperCase() + userName.slice(1);

    return (
      <li className="relative">
        <button
          type="button"
          className="font-semibold hover:text-blue-600"
          aria-haspopup="menu"
          aria-expanded={isUserMenuOpen}
          aria-controls="user-account-menu"
          onClick={() => onUserMenuOpenChange(!isUserMenuOpen)}
        >{userNameForExibition}</button>
        
        {isUserMenuOpen && (
          <ul
            id="user-account-menu"
            role="menu"
            className="absolute left-1/2 top-full z-50 mt-2 min-w-36 -translate-x-1/2 border-slate-200 bg-white p-1 shadow-lg"
          >
            <li role="none">
              <button
                type="button"
                role="menuitem"
                className="w-full px-3 py-2 text-left hover:bg-slate-100"
                onClick={() => onUserMenuOpenChange(false)}
              >
                Profile
              </button>
            </li>
            <li role="none">
              <button
                type="button"
                role="menuitem"
                className="w-full px-3 py-2 text-left text-red-600 hover:bg-slate-100"
                onClick={handleSignOut}
                disabled={isSigningOut}
              >
                {isSigningOut ? "Logging out..." : "Log out"}
              </button>
            </li>
            {signOutError && (
              <li role="none" className="px-3 py-2 text-sm text-red-600">
                <p role="alert">{signOutError}</p>
              </li>
            )}
          </ul>
        )}
      </li>
    )
  }

  if (authState === "default" && "/authorization" !== pathname) {
    return (
      <>
        <li><Link to="/authorization/login" state={{ authState: "logIn" }} className="bg-blue-600 text-white p-2 md:p-4">Log In</Link></li>
        <li><Link to="/authorization/sign-up" state={{ authState: "signUp" }} className="font-semibold hover:text-blue-600">Sign Up</Link></li>
      </>
    )
  } else if (authState === "logIn") {
    return (
      <>
        <li><Link to="/authorization/sign-up" state={{ authState: "signUp" }} className="bg-blue-600 text-white p-2 md:p-4">Sign Up</Link></li>
      </>
    )
  }

  return (
    <>
      <li><Link to="/authorization/login" state={{ authState: "logIn" }} className="bg-blue-600 text-white p-2 md:p-4">Log In</Link></li>
    </>
  )
}

const MenuHeader = () => {
  const { state } = useLocation();
  const authState = state?.authState ?? "default";
  const [isVisible, setIsVisible] = useState(true);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const previousScrollY = useRef(0);
  const hideTimeout = useRef(null);
  const isUserMenuOpenRef = useRef(isUserMenuOpen);

  function handleUserMenuOpenChange(isOpen) {
    isUserMenuOpenRef.current = isOpen;

    if (isOpen) {
      setIsVisible(true);
    }

    setIsUserMenuOpen(isOpen);
  }





  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    const previous = previousScrollY.current;

    if (isUserMenuOpenRef.current) {
      setIsVisible(true);
    } else if (currentScrollY <= 0) {
      setIsVisible(true);
    } else if (currentScrollY > previous) {
      setIsVisible(false);
    } else if (currentScrollY < previous) {
      setIsVisible(true);
    }

    previousScrollY.current = currentScrollY;
    clearTimeout(hideTimeout.current);
    if (!isUserMenuOpenRef.current) {
      hideTimeout.current = setTimeout(() => {
        if (!isUserMenuOpenRef.current && scrollY.get() > 0) {
          setIsVisible(false);
        }
      }, 2000);
    }
  });





  useEffect(() => {
    isUserMenuOpenRef.current = isUserMenuOpen;
    clearTimeout(hideTimeout.current);

    if (isUserMenuOpen) {
      return;
    }

    if (scrollY.get() > 0) {
      hideTimeout.current = setTimeout(() => {
        if (scrollY.get() > 0) {
          setIsVisible(false);
        }
      }, 2000);
    }
  }, [isUserMenuOpen, scrollY]);





  useEffect(() => () => clearTimeout(hideTimeout.current), []);

  return (
    <motion.header
      className="sticky top-0 z-50 flex flex-col gap-4 items-center bg-sky-100 p-3 md:flex-row"
      initial={false}
      animate={{ y: isVisible ? 0 : "-100%" }}
      transition={{ duration: 0.25 }}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
        <h1 className="font-sans font-bold text-3xl md:text-4xl"><span className="text-blue-600"><Link to="/">Dans</Link></span>Velopment</h1>

        <nav className="md:ml-auto">
            <ul className="flex flex-row-reverse gap-3 p-4 md:gap-8">
                <MenuHeaderPageAuth
                  authState={authState}
                  isUserMenuOpen={isUserMenuOpen}
                  onUserMenuOpenChange={handleUserMenuOpenChange}
                />
                <li><Link to="/features" className="hover:text-blue-600">Features</Link></li>
                <li><a href="https://github.com/danielnarduche-ADS" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">GitHub</a></li>
            </ul>
        </nav>
    </motion.header>
  )
}

export default MenuHeader