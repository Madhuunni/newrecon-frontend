import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { KeyValueResponse } from '@services/appcfg.service';
import { ReconRuleScriptService } from '@services/reconrulescript.service';
import { RefreshService } from '@services/refreshnotification.service';
import { MonacoEditorModule } from 'ngx-monaco-editor-v2';
import * as monaco from 'monaco-editor';

@Component({
  selector: 'app-newuser-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    MonacoEditorModule
  ],
  templateUrl: './newrule-dialog-component.html',
  styles: [`
    .dialog-content { padding : 40px }
    .font-semibold { padding-bottom: 5px }
  `]
})
export class NewRuleDialogComponent implements OnInit {
  form!: FormGroup;

  editorOptions: monaco.editor.IStandaloneEditorConstructionOptions = {
    language: 'javascript',
    suggestOnTriggerCharacters: false,
    quickSuggestions: false,
    snippetSuggestions: "none",
    quickSuggestionsDelay: 0,
    hover: { enabled: false },
    parameterHints: { enabled: false },
    minimap: { enabled: false },
    lineNumbers: "off",
    lineDecorationsWidth: 0,
    glyphMargin: false
  };
  scriptCode: string = "";

  scriptTypeData: KeyValueResponse[] = [];

  constructor(
    private fb: FormBuilder,
    private reconRuleScriptService: ReconRuleScriptService,
    private refreshService: RefreshService,
    public dialogRef: MatDialogRef<NewRuleDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.scriptTypeData = [{ key: '0', value: 'Query' }, { key: '1', value: 'JavaScript' }]
  }

  private editor!: monaco.editor.IStandaloneCodeEditor;

  onEditorInit(editor: monaco.editor.IStandaloneCodeEditor) {
    this.editor = editor;
    this.editor.setValue(this.scriptCode);
  }

  ngOnInit() {
    this.form = this.fb.group({
      rulename: [''],
      desc: [''],
      scriptType: ['']
    });
  }

  close() {
    this.dialogRef.close();
  }

  save() {
    this.scriptCode = this.editor.getValue();

    const formData = new FormData();
    formData.append('rulename', this.form.controls['rulename'].value);
    formData.append('descr', this.form.controls['desc'].value);
    formData.append('script_type', this.form.controls['scriptType'].value);
    formData.append('script', this.scriptCode);

    this.reconRuleScriptService.saveReconRules(formData).subscribe({
      next: (res: any) => {
        console.log("Rules saved successfully")
        this.refreshService.notifyRefresh({});
        this.close();
      },
      error: (err) => {
        console.error(err)
      }
    });
  }
}