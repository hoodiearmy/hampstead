# Hampstead

![Hampstead set in words: Latin, Greek and Cyrillic](documentation/specimen.png)

A typeface after the station names fired into the platform walls of London's tube lines in 1906 and 1907.

The stations of those lines, designed by the architect Leslie Green, had their names in tall tiled capitals along the
platforms. Hampstead takes its letters from the walls that survive, and its name from the nickname of the line that
opened in 1907. The outlines are drawn by hand after freely licensed photographs; no existing font was copied.

## What it holds

- One weight, upright. Every stroke that ends has a serif; only the round O has none.
- More than 950 characters: Latin for the languages of Europe and for Vietnamese, Greek of today and in the old
  spelling, and Cyrillic, including Kazakh, Kyrgyz, Tajik and Tatar.
- Figures, punctuation, and arrows in the manner of the painted signs of 1907.
- Accents that attach to any letter.
- Three stylistic sets: a G without its upper serif (`ss01`), a C without the point on its back (`ss02`) and a G with a
  tall upper serif (`ss03`).

The walls had capitals only, and not all of them. The small letters, Greek, Cyrillic and most signs are our own, worked
out from the letters that survive. [How it was drawn](documentation/DESIGN.md) says which letter comes from where.

## On the walls

<table>
  <tr>
    <td width="50%"><img src="documentation/photographs/heath-street.jpg" alt="HEATH STREET in brown on yellow-lit cream tiles, the name first planned for Hampstead station"><br>Heath Street, the name first planned for Hampstead. Photo: dilettantiquity</td>
    <td width="50%"><img src="documentation/photographs/caledonian-road.jpg" alt="CALEDONIAN ROAD in dark brown on white tiles; the C has a small point on its back"><br>Caledonian Road. Photo: Sunil060902</td>
  </tr>
  <tr>
    <td width="50%"><img src="documentation/photographs/chalk-farm.jpg" alt="CHALK FARM in dark red on cream tiles; the C has a smooth back"><br>Chalk Farm. Photo: Sunil060902</td>
    <td width="50%"><img src="documentation/photographs/belsize-park.jpg" alt="BELSIZE PARK in dark red on cream tiles, with two dots before and between the words"><br>Belsize Park. Photo: Sunil060902</td>
  </tr>
  <tr>
    <td width="50%"><img src="documentation/photographs/holloway-road.jpg" alt="HOLLOWAY ROAD in dark brown on white tiles, above bands of brown and orange"><br>Holloway Road. Photo: Sunil060902</td>
    <td width="50%"><img src="documentation/photographs/tufnell-park.jpg" alt="TUFNELL PARK in dark purple on white tiles, above two orange bands"><br>Tufnell Park. Photo: Sunil060902</td>
  </tr>
  <tr>
    <td width="50%"><img src="documentation/photographs/covent-garden.jpg" alt="COVENT GARDEN in near-black on white tiles, above two yellow bands"><br>Covent Garden. Photo: Sunil060902</td>
    <td width="50%"><img src="documentation/photographs/gillespie-road.jpg" alt="GILLESPIE ROAD in dark red on white tiles, beside a painted arch with WAY OUT and an arrow"><br>Gillespie Road, now Arsenal. Photo: Christopher Hilton</td>
  </tr>
</table>

The photographs have [their own licenses](documentation/photographs/CREDITS.md).

## In the font

![Latin: the 26 capitals, the 26 small letters, and 220 letters with accents or for further languages](documentation/sheet-latin.png)

![Figures, fractions, punctuation, money and other signs, and ten arrows with barbed heads](documentation/sheet-signs.png)

![Greek capitals and small letters, those with today's accents, and 218 of the old spelling](documentation/sheet-greek.png)

![Cyrillic: 64 capitals and 64 small letters](documentation/sheet-cyrillic.png)

![Vietnamese: letters with hooks, horns, dots below and double accents](documentation/sheet-vietnamese.png)

## Use it

Install [`Hampstead-Regular.ttf`](fonts/ttf/Hampstead-Regular.ttf) or
[`Hampstead-Regular.otf`](fonts/otf/Hampstead-Regular.otf), not both. The letters are the same.

## Can you read these letters every day?

Readers of Greek, Vietnamese, Russian, Ukrainian, Serbian, Bulgarian, Kazakh, Kyrgyz, Tajik and Skolt Sámi haven't
looked at theirs yet. If something looks wrong to you, please open an issue. A picture helps.

## Build it

You need Node 18 or newer, and Python with fontTools 4.63.

```
sh sources/build.sh
```

The drawings are in `sources/letters/`. The build writes both font files, and `sources/Hampstead-Regular.ufo` for font
editors.

## License

The SIL Open Font License, version 1.1: see [OFL.txt](OFL.txt). You may use the font for anything, change it and pass it
on. You may not sell it by itself.

This project isn't connected with or endorsed by Transport for London.
