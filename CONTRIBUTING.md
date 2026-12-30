# Contributing

## Report a skill

Open an issue with the `id` of the skill from `index/`:

* it is harmful or tries to steer an agent against its user
* its license or credit is wrong
* it is yours and you want it removed
* its topic is wrong

Never paste a credential into an issue. Name the file and the line.

## Do not edit generated files

`skills/`, `index/`, `notices/`, `categories.json` and `licenses.lock.json` are generated, and the next run deletes manual changes. A fix belongs in one of these places:

* **The text of a skill:** the source repository of the skill.
* **Topics, the license rule, the scanner:** [useit](https://github.com/akiciemir/useit), in `catalog/`, `src/bundle/` and `src/safety/`.

The generator runs in a clone of useit, on the skills that useit has downloaded:

```sh
node src/library/main.ts --out ../useit-library
```

It accepts only an empty folder or a folder with the `.useit-library` file, because it deletes the generated folders first.

## Rules

* Files of a skill are here only when a license text clearly allows redistribution. A claim in the front matter is not enough when a file contradicts it.
* The files of a skill are never changed. `.gitattributes` keeps their bytes.
* Nothing from a skill is ever run.
* Run `node tests/test.ts` with Node.js 24 before a pull request. It needs no packages.
* Use [Conventional Commits](https://www.conventionalcommits.org/) for messages.
