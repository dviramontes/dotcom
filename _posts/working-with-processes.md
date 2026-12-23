---
title: 'Working with Processes in the Terminal'
excerpt: 'A practical guide to finding, monitoring, and stopping processes on macOS and Linux.'
coverImage: '/assets/blog/working-with-processes/cover.webp'
date: '2026-12-22T12:00:00.000Z'
author:
  name: David Viramontes
  picture: '/assets/blog/authors/davm.png'
ogImage:
  url: '/assets/blog/working-with-processes/cover.png'
---

These are my notes on finding, monitoring, and stopping processes from the terminal on macOS and Linux.

Almost every command you run in a terminal starts a new process. When you type `ls`, your shell (zsh, bash, fish, etc.) creates a process to execute it. The exceptions are shell builtins like `cd`, which run inside the shell's own process. Each process has an ID (PID), uses system resources, and can be monitored with tools like `ps` and `top`.

## Find and inspect processes

Search by name:

```bash
pgrep node
ps aux | grep node
```

Show the details for one PID:

```bash
ps -p <pid> -o pid,ppid,user,%cpu,%mem,etime,command
```

Sort by CPU, then by memory, on Linux:

```bash
ps aux --sort=-%cpu | head
ps aux --sort=-%mem | head
```

The macOS version of `ps` has no `--sort`, so use `-r` for CPU and `-m` for memory:

```bash
ps aux -r | head
ps aux -m | head
```

See which process started which with `pstree` (on macOS, `brew install pstree`):

```bash
pstree
```

Without `pstree`, you can print parent PIDs instead:

```bash
ps -axo pid,ppid,command
```

For a live view, use `top`, or `htop` if you have it installed.

## Stop a process

Ask it to exit with `TERM` first, which gives it a chance to clean up. Only escalate to `KILL` (the same as `kill -9`) if it doesn't respond:

```bash
kill -TERM <pid>
kill -KILL <pid>
```

Or stop every process that matches a name:

```bash
pkill node
```

List all the available signals:

```bash
kill -l
```

## Free up a port

See what is listening on a port:

```bash
lsof -nP -iTCP:4000 -sTCP:LISTEN
```

On Linux, `ss` works too:

```bash
ss -lptn | grep ':4000'
```

Then stop it:

```bash
kill $(lsof -ti TCP:4000 -sTCP:LISTEN)
```

The `-sTCP:LISTEN` part matters. Without it, `lsof` also returns clients connected to that port, which could include your browser.

## Run in the background

Add `&` to run a command in the background, and `jobs` to list what's running there:

```bash
long_command &
jobs
```

Use `nohup` to keep it running after you close the terminal:

```bash
nohup long_command > out.log 2>&1 &
```

## Trace system calls

On Linux:

```bash
strace -p <pid>
```

On macOS, where System Integrity Protection can limit what you can trace:

```bash
sudo dtruss -p <pid>
```

## Check on services

Some processes are started by a service manager rather than by you. On Linux with systemd:

```bash
systemctl status <service>
sudo systemctl restart <service>
journalctl -u <service> -f
```

On macOS with launchd:

```bash
launchctl list | grep -i <name>
```

## Bonus: keep a command out of your history

Start a command with a space and your shell can leave it out of its history file, which is handy when the command contains something sensitive. Note the extra space after the `$` prompt:

```bash
$  export API_KEY=abc123
```

This works by default in fish. In zsh, turn it on in `~/.zshrc`:

```bash
setopt HIST_IGNORE_SPACE
```

In bash, set it in `~/.bashrc`:

```bash
HISTCONTROL=ignorespace
```

This only affects history. It doesn't hide the process: while a command runs, other users on the system may still be able to see it, arguments included, with `ps`.

## Bonus: watch a command for changes

`watch` reruns a command on an interval and shows the latest output. Most Linux distributions include it. On macOS, install it with `brew install watch`.

It's handy for anything that changes over time, like Kubernetes pods during a rollout. Refresh every second, with `-d` highlighting what changed since the last run:

```bash
watch -n 1 -d kubectl get pods
```

You'll see old pods terminate while new ones go from `Pending` to `ContainerCreating` to `Running`.

Use `-g` to exit as soon as the output changes. This waits until a deployment's number of ready replicas changes, then prints a message:

```bash
watch -g "kubectl get deployment <name> -o jsonpath='{.status.readyReplicas}'" && echo 'ready replicas changed'
```

Avoid using `-g` with plain `kubectl get pods`. Its `AGE` column keeps changing, so `watch` would exit even if nothing happened to your pods.

Press `Ctrl+C` to stop watching.
