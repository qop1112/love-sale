"use client";
import { useUI } from "@/store/ui";
import { useI18n } from "@/lib/i18n";

export default function SettingsPage(){
  const { density, setDensity, currency, setCurrency } = useUI();
  const { locale, setLocale } = useI18n();

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Settings</h1>
      <section className="card">
        <h3 className="font-semibold mb-2">Theme & Density</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="label">Density</label>
            <select className="input" value={density} onChange={(e)=> setDensity(e.target.value as any)}>
              <option value="compact">compact</option>
              <option value="cozy">cozy</option>
              <option value="comfortable">comfortable</option>
            </select>
          </div>
          <div>
            <label className="label">Currency</label>
            <select className="input" value={currency} onChange={(e)=> setCurrency(e.target.value as any)}>
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </div>
          <div>
            <label className="label">Locale</label>
            <select className="input" value={locale} onChange={(e)=> setLocale(e.target.value as any)}>
              <option>en</option>
              <option>ar</option>
            </select>
          </div>
        </div>
      </section>
      <section className="card">
        <h3 className="font-semibold mb-2">Keyboard Shortcuts</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-white/80">
          <li><kbd className="badge">/</kbd> Open search</li>
          <li><kbd className="badge">g</kbd> then <kbd className="badge">d</kbd>/<kbd className="badge">o</kbd>/<kbd className="badge">p</kbd>/<kbd className="badge">c</kbd>/<kbd className="badge">r</kbd> Navigate</li>
          <li><kbd className="badge">n</kbd> New item</li>
          <li><kbd className="badge">esc</kbd> Close panel or dialog</li>
        </ul>
      </section>
    </div>
  )
}
