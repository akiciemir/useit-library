<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<br />
<div align="center">
  <h3 align="center">useit-library</h3>

  <p align="center">
    Agent skills from many authors, sorted by topic, with their licenses and sources.
    <br />
    <a href="skills/README.md"><strong>Browse the skills »</strong></a>
    <br />
    <br />
    <a href="https://github.com/akiciemir/useit-library/issues/new?labels=bug">Report a Problem</a>
    &middot;
    <a href="https://github.com/akiciemir/useit-library/issues/new?labels=removal">Ask for Removal</a>
    <br />
    English | <a href="README.tr.md">Türkçe</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About The Project</a></li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#safety">Safety</a></li>
    <li><a href="#report-or-remove-a-skill">Report or Remove a Skill</a></li>
    <li><a href="#relation-to-useit">Relation to useit</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

A skill is a folder with a `SKILL.md` file that teaches a coding agent one task. This repository lists 10,000 skills in 32 groups and 266 topics. For 7,996 of them, from 65 GitHub repositories, the files are here too. The others are only listed with a link, mostly because their license does not clearly allow redistribution.

* **Third-party content:** other people wrote these skills. They are not reviewed or endorsed here.
* **Pinned sources:** every entry links to the exact commit it comes from.
* **Clear licenses only:** files are here only when a license text allows redistribution: MIT, MIT-0, Apache-2.0, BSD, ISC, CC0 or CC BY 4.0.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

Start at [skills/README.md](skills/README.md). Each group has a page with a table of its skills. To use a skill, read it first, then copy its folder to the skills folder of your agent, for example `~/.claude/skills/<name>/`.

```text
skills/<group>/<topic>/<owner>__<repo>__<name>/SKILL.md
skills/<group>/README.md
index/<group>.jsonl
notices/<owner>__<repo>.txt
categories.json
licenses.lock.json
```

`index/` is for programs: one JSON object per line with `id`, `name`, `topics`, `license`, `risk`, `source`, `files`, and `path` or the `reason` why the files are not here. For a skill without files, `license` is only what its source states.

Images, fonts and other binary files, empty and very large files, git control files and agent instruction files such as `CLAUDE.md` were left out, so some skills may miss a part. The source link leads to the original.

Paths are up to 180 characters long. On Windows, clone to a short folder.

The tests need Node.js 24 and no packages: `node tests/test.ts`

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Safety

A skill is an instruction to an agent that can change files and run commands. Read a skill before you use it.

The files were scanned only statically, with the scanner of useit: patterns for known harmful commands, hidden text and prompt injection, and formats of credentials. Nothing was run. Such a scan misses things and can be evaded. Skills that the scanner blocked are left out completely. Skills with a warning have `"risk": "warn"` and the reasons in `index/`, and a note in the table.

Many security skills describe attacks for tests that the owner of a system has allowed. Antivirus software may report such files.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Report or Remove a Skill

[Open an issue](https://github.com/akiciemir/useit-library/issues/new) with the `id` of the skill when it is harmful, has the wrong license or credit, or is yours and you want it removed. Do not paste credentials into an issue. Authors do not have to give a reason. A problem in the text of a skill belongs to its source repository.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Relation to useit

[useit](https://github.com/akiciemir/useit) helps coding agents find and load the right skill. Its generator, `src/library/`, creates `skills/`, `index/`, `notices/` and the two JSON files here from the skills useit downloads. useit does not need this repository and does not read it: this is the copy for people to browse.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Every skill keeps the license of its author: see `license` in `index/` and the texts in `notices/`. The files written for this repository are under the MIT License. See [LICENSE.md](LICENSE.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Emir Akıcı - [akici.is-a.dev](https://akici.is-a.dev) - [@akiciemir](https://github.com/akiciemir)

Project Link: [https://github.com/akiciemir/useit-library](https://github.com/akiciemir/useit-library)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

* The authors of the skills, named in `notices/`
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [Img Shields](https://shields.io)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

[contributors-shield]: https://img.shields.io/github/contributors/akiciemir/useit-library.svg?style=for-the-badge
[contributors-url]: https://github.com/akiciemir/useit-library/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/akiciemir/useit-library.svg?style=for-the-badge
[forks-url]: https://github.com/akiciemir/useit-library/network/members
[stars-shield]: https://img.shields.io/github/stars/akiciemir/useit-library.svg?style=for-the-badge
[stars-url]: https://github.com/akiciemir/useit-library/stargazers
[issues-shield]: https://img.shields.io/github/issues/akiciemir/useit-library.svg?style=for-the-badge
[issues-url]: https://github.com/akiciemir/useit-library/issues
