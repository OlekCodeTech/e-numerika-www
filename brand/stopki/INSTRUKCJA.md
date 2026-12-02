# Stopki e-mail E-Numerika

Pliki: po jednym HTML na osobę oraz `podglad.html` ze wszystkimi stopkami.

## Jak ustawić
1. Otwórz `podglad.html` w przeglądarce.
2. Zaznacz całą stopkę w białej ramce i skopiuj (Ctrl+C).
3. Wklej w ustawieniach podpisu:
   - **Gmail / Google Workspace:** Ustawienia → Zobacz wszystkie ustawienia → Ogólne → Podpis.
   - **Outlook:** Plik → Opcje → Poczta → Podpisy.
   - **Thunderbird:** Konfiguracja kont → pole podpisu, zaznacz „Użyj HTML” i wklej zawartość pliku `.html` danej osoby.
   - **Poczta na telefonie (iPhone):** wyślij sobie maila ze stopką, skopiuj ją z wiadomości i wklej w Ustawienia → Poczta → Podpis.

## Logo
Logo wczytuje się z adresu: https://olekcodetech.github.io/e-numerika-www/brand/png/stopka-logo.png
Po wdrożeniu nowej strony na e-numerika.pl wygeneruj stopki ponownie z adresem docelowym (patrz nagłówek `scripts/gen-stopki.mjs`) i wklej je jeszcze raz.

## Zmiana danych
Imię, stanowisko, telefon i e-mail każdej osoby są na górze pliku `scripts/gen-stopki.mjs` (lista `people`). Pole `role` jest puste: wpisz stanowisko, jeśli ma się pojawiać pod nazwiskiem.
