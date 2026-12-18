clean () 
{ 
    grep -v -E '^(npx|npm|\[demo\]|Source:|<!--|This example also|The code on this|```bash)' $1 | sed 's/The install command adds them at the exact version.*//'
}
