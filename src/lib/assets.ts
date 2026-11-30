export const LOGO_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrCPzLtjtGmx9ElJb2ZFZrFwdy68LavZkV0q4FDJoM0l9WyM0dQYANl70gbM611d5jHiMHxpqUc9HQWTl5esydXaHCa8cR0DDDxvqVkZ0DrBWALyNcGmIDy2pnbhyN1jT8v75KkvlC1wvGyAQKXtx1fDsyh88_4wTQfHPoh_7XtYjtwZ-wWXHm9urMuyyNL-XqsA114JIlE9KCYVuI-zzMV-wbEXiMySLJubyOeAtr67yg";

export const AVATAR_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAM2vZWgsHlKqOcOcd2QE1nys69fcVr8r4V1u5HnbbPG2eDRVVJpXM7nEz2Ghn1yQxx4WWScC4TgaNM8iueA5FMomPT68PSS-ZmFfkT2jevvIOyxuHgm-8xgFDSgRHaRiYF0lSpZXibZKXduvBmyADfChiU1lLvqV_Y3hHTaC8m0YED3Vbrtdtd7ofswr2M3TNEC0fY_OpS8gkIHnxDtELspo0uENpq9gM8_pfNpNZP";

export const WHATSAPP_NUMBER = "918848407135";

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
