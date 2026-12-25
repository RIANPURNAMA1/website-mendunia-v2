import { Lexend, Noto_Sans_JP, Poppins, Shippori_Mincho } from "next/font/google";

const lexend = Lexend({ variable: "--f-lexend", subsets: ["latin"] });
const poppins = Poppins({ variable: "--f-poppins", weight: ["400", "500", "600", "700"], subsets: ["latin"] });
const notoJp = Noto_Sans_JP({ variable: "--f-noto-jp", preload: false });
const mincho = Shippori_Mincho({ variable: "--f-mincho", weight: ["600", "700"], preload: false });

export const fonts = `${lexend.variable} ${poppins.variable} ${notoJp.variable} ${mincho.variable} antialiased`;
