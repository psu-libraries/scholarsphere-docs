# ScholarSphere Documentation Site

## Dependencies

This project requires Python and SASS. Installation instructions:

- [Python](https://formulae.brew.sh/formula/python@3.14)
- [SASS](https://github.com/sass/homebrew-sass/blob/master/README.md)
  - ```bash
    brew tap dart-lang/dart
    brew trust dart-lang/dart
    brew install sass/sass/sass
    ```

## Set Up

If you need to grant permission to run the following set up scripts, run the following command:

```bash
chmod +x bin/<script_name>
```

### Create Python Virtual Environment (only needed on initial set up)

```bash
source bin/create-venv
```

### Enter Python Virtual Environment

```bash
source bin/venv
```

**Run the `deactivate` command to exit the Python Virtual Environment**

### Install Dependencies

```bash
pip install -r requirements.txt
```

## MkDocs

https://www.mkdocs.org/

### Live Server

From within the Python Virtual Environment:

```bash
mkdocs serve
```

>[!important]
> The `mkdocs serve` command will **not** live update your styles. If you are modifying the stylesheet, you should use the `bin/serve-styles` command instead. This command will build the stylesheet and start the live server. Any changes to the stylesheet will require you to stop the live server and run `bin/serve-styles` again. Changing styles will require [SASS](https://sass-lang.com/install/) CLI to be installed on your machine.
