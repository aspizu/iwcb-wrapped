#!/bin/bash
aria2c -c -j 16 -x 16 -s 16 -i entries.txt -U "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36"
