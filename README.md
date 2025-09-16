# CompodocDemo

1. Run `npm i` (node 22)
2. run `npx nx run demo:compodoc` which will create docs for `/demo` library

compodoc will hang while parsing the file `demo/src/lib/demo/demo.ts`

changing the line
 
`input.required<Array<PerformanceDataPoint>, Array<PerformanceDataPoint>>`

to 

`input.required<any, any>`

will make compodoc work
