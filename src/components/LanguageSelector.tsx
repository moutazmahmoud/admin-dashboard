import { useLanguageStore } from "../store/useLanguageStore";

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguageStore();

  return (
    <div className="dropdown-end dropdown">
      <button tabIndex={0} className="btn-ghost btn-circle btn uppercase">
        {language}
      </button>
      <ul
        tabIndex={0}
        className="dropdown-content menu rounded-box z-[1] w-24 bg-base-100 p-2 shadow"
      >
        <li onClick={() => setLanguage("en")}>
          <a>EN</a>
        </li>
        <li onClick={() => setLanguage("ar")}>
          <a>AR</a>
        </li>
      </ul>
    </div>
  );
};

export default LanguageSelector;
