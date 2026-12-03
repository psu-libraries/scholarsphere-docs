# ScholarSphere Documentation Site

the `gh-pages` branch of this repository is published as https://docs.scholarsphere.psu.edu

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
