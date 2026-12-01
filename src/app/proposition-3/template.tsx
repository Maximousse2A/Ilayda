// Remonte à chaque changement de pièce : le contenu entre doucement après le rideau.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="fade-in">{children}</div>;
}
