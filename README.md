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
bin/serve
```

This will set SASS to watch for changes, and will start the mkdocs live server.

### Build

Building the project is a great way to share it with product owners, since it does not need to run on a web server.

```bash
bin/build
```
