import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { KeyValueResponse } from '@services/appcfg.service';
import { ReconRuleScriptService, ReconRuleScriptData } from '@services/reconrulescript.service';
import { RefreshService } from '@services/refreshnotification.service';
import { MonacoEditorModule } from 'ngx-monaco-editor-v2';
import * as monaco from 'monaco-editor';

@Component({
  selector: 'app-editrule-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    MonacoEditorModule
  ],
  templateUrl: './editrule-dialog-component.html',
  styles: [`
    .dialog-content { padding: 40px }
    .font-semibold { padding-bottom: 5px }
  `]
})
export class EditRuleDialogComponent implements OnInit {

  form!: FormGroup;
  scriptTypeData: KeyValueResponse[] = [];
  editorOptions: monaco.editor.IStandaloneEditorConstructionOptions = {
    language: 'javascript',
    suggestOnTriggerCharacters: false,
    quickSuggestions: false,
    snippetSuggestions: 'none',
    quickSuggestionsDelay: 0,
    hover: { enabled: false },
    parameterHints: { enabled: false },
    minimap: { enabled: false },
    lineNumbers: 'off',
    lineDecorationsWidth: 0,
    glyphMargin: false
  };
  scriptCode: string = "";

  constructor(
    private fb: FormBuilder,
    private reconRuleScriptService: ReconRuleScriptService,
    private refreshService: RefreshService,
    public dialogRef: MatDialogRef<EditRuleDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ReconRuleScriptData
  ) {
    this.scriptTypeData = [{ key: '0', value: 'jQuery' }, { key: '1', value: 'JavaScript' }]
  }

  ngOnInit() {
    this.form = this.fb.group({
      idValue: [this.data.id],
      rulename: [this.data.rulename],
      desc: [this.data.descr],
      scriptType: [this.data.script_type]
    });
    this.scriptCode = this.data.script;
  }

  private editor!: monaco.editor.IStandaloneCodeEditor;

  onEditorInit(editor: monaco.editor.IStandaloneCodeEditor) {
    this.editor = editor;
    this.editor.setValue(this.scriptCode);
  }

  close() {
    this.dialogRef.close();
  }

  save() {
    this.scriptCode = this.editor.getValue();

    const formData = new FormData();
    formData.append('id', this.form.controls['idValue'].value);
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
      error: (err) => { console.error(err) }
    });
  }
}