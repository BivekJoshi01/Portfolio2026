import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleLanguage } from "../redux/Reducer/languageSlice";

const ModeLanguage = () => {
  const dispatch = useDispatch();
  const lang = useSelector((state) => {
    return state.lang.lang;
  });

  return (
    <div
      className="
          flex items-center p-1.5 gap-1
        "
    >
      {/* Language Button */}
      <button
        onClick={() => dispatch(toggleLanguage())}
        title="Switch Language"
        className="
            group
            w-12 h-12 rounded-xl
            flex flex-col items-center justify-center gap-0.5
            transition-all duration-300 active:scale-90
          "
      >
        {lang === "en" ? (
          <img src={`https://flagcdn.com/w20/np.png`} alt="np" />
        ) : (
          <img src={`https://flagcdn.com/w40/gb.png`} alt="en" />
        )}
        <span className="text-[10px] font-bold tracking-tighter uppercase">
          {lang === "en" ? "ने" : "EN"}
        </span>
      </button>
    </div>
  );
};

export default ModeLanguage;
