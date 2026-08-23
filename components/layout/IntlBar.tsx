import LanguageSwitcher from "./LanguageSwitcher";

export default function IntlBar() {
  return (
    <div className="bg-night text-ivory">
      <div className="container-x flex items-center justify-end py-2">
        <LanguageSwitcher />
      </div>
    </div>
  );
}
