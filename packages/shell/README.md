# @qui-cli/shell

@qui-cli Plugin: Standardized shelljs wrapper

[![npm version](https://badge.fury.io/js/@qui-cli%2Fshell.svg)](https://npmjs.com/package/@qui-cli/shell)
[![Module type: ESM](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://nodejs.org/api/esm.html)

## Install

```sh
npm install @qui-cli/shell @qui-cli/core
```

If developing a reusable plugin:

```sh
npm install --save-peer  @qui-cli/shell@>=3
```

## Usage

```ts
import { Shell } from '@qui-cli/shell';
import { Core } from '@qui-cli/core';

// configure Shell
Shell.configure({ showCommands: true });

// load user-provided command-line arguments
await Core.run();

// use Shell
await Shell.execAsync('echo "hello world"');
```

## Configuration

```ts
export type Configuration = Plugin.Configuration & {
  showCommands?: boolean;
  silent?: boolean;
};
```

### `showCommands`

Display the command itself in the console. Defaults to `true`.

### `silent`

Hide command output in the console. Defaults to `false`.

## Options

`Shell` exposes both `showCommands` and `silent` as user-configurable command line arguments.

## Initialization

After user-provided command line arguments are parsed, `Shell` is updated to reflect user-specified configuration.

## API

```ts
import { Shell } from '@qui-cli/shell';
```

### `Shell.get()`

Returns the actual [shelljs](https://www.npmjs.com/package/shelljs) object.

### `Shell.exec(command): shelljs.ShellString`

Run a command synchronously and return its result.

### `Shell.execAsync(command): Promise<shelljs.ShellString>`

Run a command without blocking the event loop. The command's standard output and standard error
stream to the terminal as they arrive unless `silent` is enabled. In either mode, the promise
resolves with the captured `stdout`, `stderr` and exit `code`, including nonzero exit codes.

```ts
const build = await Shell.execAsync('npm run build');
if (build.code !== 0) {
  process.exitCode = build.code;
}
```

### `Shell.getPreviousResult(): shelljs.ShellString | undefined`

Get the result of the last command to finish, or `undefined` if none has finished yet.

### `Shell.isSilent(): boolean`

Whether or not the shell is currently set to `silent`.

### `Shell.commandsShown(): boolean`

Whether or not the shell is currently set to `showCommands`.
