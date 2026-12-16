#!/bin/bash
#
# Set variable for target node (your AWS EC2 instance)
target="ubuntu@100.31.66.197"
# Set variable for target directory where the app should be stored
dir="~/trafficlight"
# Set private key
key="$HOME/.ssh/lachnita.pem"
# check if private key is set
if [ ! -f "$key" ]; then
    echo "private key $key does not exist!"
    exit 1
fi
# remove (with ssh) target directory for the app
ssh -i "$key" -o StrictHostKeyChecking=no "$target" "rm -rf $dir"
# create (with ssh) target directory for the app
ssh -i "$key" -o StrictHostKeyChecking=no "$target" "mkdir -p $dir"
# copy (with scp) all bash script to destination
scp -i "$key" -o StrictHostKeyChecking=no *.sh "$target:$dir/"
# copy (with scp) the backend to destination
scp -i "$key" -o StrictHostKeyChecking=no -r backend "$target:$dir/"
# copy (with scp) dockerfile to destination
scp -i "$key" -o StrictHostKeyChecking=no Dockerfile "$target:$dir/"
# copy (with scp) unit testing files to destination
scp -i "$key" -o StrictHostKeyChecking=no trafficlight.test.js "$target:$dir/"
scp -i "$key" -o StrictHostKeyChecking=no package.json "$target:$dir/"
scp -i "$key" -o StrictHostKeyChecking=no 00-Exercise.md "$target:$dir/"
echo "scp completed"
