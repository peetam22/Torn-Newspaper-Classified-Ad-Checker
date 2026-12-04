# Torn Classified Ad Checker

A Tampermonkey userscript for Torn City that checks whether the currently viewing player has an active classified advertisement in the Torn Newspaper.

## Features

- Automatically detects the current player's ID from the Torn page.
- Checks classified advertisement links using the player ID.
- Ignores ordinary profile/navigation links that do not contain the player ID in brackets.
- Displays a persistent status notification beside the newspaper instructions.
- Uses a full colored border to indicate status:
  - **Green:** An active classified advertisement was found.
  - **Yellow:** The page is still being checked.
  - **Red:** No matching advertisement was found after reaching the bottom of the page.
- Watches for page changes and rechecks when content loads.

## Screenshots

### Active Advertisement
![Active classified advertisement](https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Classified-Ad-Checker/main/images/Screenshot%202026-12-04%20073727.png)

### No Active Advertisement
![No active classified advertisement](https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Classified-Ad-Checker/main/images/Screenshot%202026-12-04%20081312.png)

### Checking Advertisements
![Checking classified advertisements](https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Classified-Ad-Checker/main/images/Screenshot%202026-12-04%20081346.png)

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open the [userscript file](https://raw.githubusercontent.com/peetam22/Torn-Newspaper-Classified-Ad-Checker/main/Torn_Classified_Ad_Checker.user.js).
3. Tampermonkey should prompt you to install the script.
4. Visit the [Torn Newspaper Classified Ads page](https://www.torn.com/newspaper_class.php).

## Updates

The userscript includes GitHub `@updateURL` and `@downloadURL` metadata so Tampermonkey can check this repository for updates.

## Source

[GitHub repository](https://github.com/peetam22/Torn-Newspaper-Classified-Ad-Checker)

Created by **peeta22**.

## License

This project is licensed under the [MIT License](LICENSE).
