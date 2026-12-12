#!/bin/bash
for page in pages/*.html; do
    outfile="${page%.html}.txt"
    if [[ -f $outfile ]]; then
        continue
    fi
    pandoc "$page" -t plain -o "$outfile"
done
