export const accuracy = {
  tzGap: "Pozor: ta ura tam ni obstajala, ker so tisto noč ure premaknili za eno uro naprej. Zato jo štejemo kot trenutek tik po premiku. Če v tvojem rojstnem listu piše drugače, razliko od UTC vnesi ročno.",
  tzAmbiguous: "Pozor: ta ura se je tam ponovila dvakrat, ker so tisto noč ure premaknili za eno uro nazaj. Vzeli smo prvo (poletni čas). Če je bilo rojstvo v drugi uri, razliko od UTC vnesi ročno.",
  solarTime: (t: string) => `Steber ure je izračunan po pravem sončnem času v kraju rojstva (${t}).`,
  monthAmbiguous: "Ravno na tvoj rojstni dan se zamenja sončni mesec, zato je steber meseca odvisen od ure rojstva.",
};
