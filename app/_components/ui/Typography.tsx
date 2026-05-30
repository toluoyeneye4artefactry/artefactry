export const H1 = ({ children }: { children: React.ReactNode }) => (
  <h1 className="text-3xl font-semibold tracking-tight">{children}</h1>
);

export const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl font-semibold tracking-tight">{children}</h2>
);

export const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg font-medium tracking-tight">{children}</h3>
);

export const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-gray-600">{children}</p>
);
