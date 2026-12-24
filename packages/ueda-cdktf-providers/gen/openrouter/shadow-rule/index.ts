// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface ShadowRuleConfig extends cdktf.TerraformMetaArguments {
  /**
  * Whether to copy traffic. Defaults to true.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#enabled ShadowRule#enabled}
  */
  readonly enabled?: boolean | cdktf.IResolvable;
  /**
  * Percentage of matching traffic to copy (1–100). Omit to copy all matching traffic.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#sample_percent ShadowRule#sample_percent}
  */
  readonly samplePercent?: number;
  /**
  * Exact model variant permaslug to match. Changing it replaces the rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#source_model ShadowRule#source_model}
  */
  readonly sourceModel: string;
  /**
  * Public UUID of a BYOK credential, not the secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#target_byok_key_id ShadowRule#target_byok_key_id}
  */
  readonly targetByokKeyId?: string;
  /**
  * Endpoint UUID. Set exactly one of `target_endpoint_id` and `target_byok_key_id`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#target_endpoint_id ShadowRule#target_endpoint_id}
  */
  readonly targetEndpointId?: string;
  /**
  * Model variant permaslug to run. Omit to use the source model.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#target_model ShadowRule#target_model}
  */
  readonly targetModel?: string;
  /**
  * Workspace UUID. Changing it replaces the rule.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#workspace_id ShadowRule#workspace_id}
  */
  readonly workspaceId: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule openrouter_shadow_rule}
*/
export class ShadowRule extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_shadow_rule";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a ShadowRule resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the ShadowRule to import
  * @param importFromId The id of the existing ShadowRule that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the ShadowRule to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_shadow_rule", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/shadow_rule openrouter_shadow_rule} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options ShadowRuleConfig
  */
  public constructor(scope: Construct, id: string, config: ShadowRuleConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_shadow_rule',
      terraformGeneratorMetadata: {
        providerName: 'openrouter',
        providerVersion: '0.3.511'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._enabled = config.enabled;
    this._samplePercent = config.samplePercent;
    this._sourceModel = config.sourceModel;
    this._targetByokKeyId = config.targetByokKeyId;
    this._targetEndpointId = config.targetEndpointId;
    this._targetModel = config.targetModel;
    this._workspaceId = config.workspaceId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // enabled - computed: true, optional: true, required: false
  private _enabled?: boolean | cdktf.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktf.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // sample_percent - computed: false, optional: true, required: false
  private _samplePercent?: number; 
  public get samplePercent() {
    return this.getNumberAttribute('sample_percent');
  }
  public set samplePercent(value: number) {
    this._samplePercent = value;
  }
  public resetSamplePercent() {
    this._samplePercent = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get samplePercentInput() {
    return this._samplePercent;
  }

  // source_model - computed: false, optional: false, required: true
  private _sourceModel?: string; 
  public get sourceModel() {
    return this.getStringAttribute('source_model');
  }
  public set sourceModel(value: string) {
    this._sourceModel = value;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceModelInput() {
    return this._sourceModel;
  }

  // target_byok_key_id - computed: false, optional: true, required: false
  private _targetByokKeyId?: string; 
  public get targetByokKeyId() {
    return this.getStringAttribute('target_byok_key_id');
  }
  public set targetByokKeyId(value: string) {
    this._targetByokKeyId = value;
  }
  public resetTargetByokKeyId() {
    this._targetByokKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetByokKeyIdInput() {
    return this._targetByokKeyId;
  }

  // target_endpoint_id - computed: false, optional: true, required: false
  private _targetEndpointId?: string; 
  public get targetEndpointId() {
    return this.getStringAttribute('target_endpoint_id');
  }
  public set targetEndpointId(value: string) {
    this._targetEndpointId = value;
  }
  public resetTargetEndpointId() {
    this._targetEndpointId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetEndpointIdInput() {
    return this._targetEndpointId;
  }

  // target_model - computed: false, optional: true, required: false
  private _targetModel?: string; 
  public get targetModel() {
    return this.getStringAttribute('target_model');
  }
  public set targetModel(value: string) {
    this._targetModel = value;
  }
  public resetTargetModel() {
    this._targetModel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetModelInput() {
    return this._targetModel;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // workspace_id - computed: false, optional: false, required: true
  private _workspaceId?: string; 
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }
  public set workspaceId(value: string) {
    this._workspaceId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceIdInput() {
    return this._workspaceId;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      enabled: cdktf.booleanToTerraform(this._enabled),
      sample_percent: cdktf.numberToTerraform(this._samplePercent),
      source_model: cdktf.stringToTerraform(this._sourceModel),
      target_byok_key_id: cdktf.stringToTerraform(this._targetByokKeyId),
      target_endpoint_id: cdktf.stringToTerraform(this._targetEndpointId),
      target_model: cdktf.stringToTerraform(this._targetModel),
      workspace_id: cdktf.stringToTerraform(this._workspaceId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      enabled: {
        value: cdktf.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      sample_percent: {
        value: cdktf.numberToHclTerraform(this._samplePercent),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      source_model: {
        value: cdktf.stringToHclTerraform(this._sourceModel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      target_byok_key_id: {
        value: cdktf.stringToHclTerraform(this._targetByokKeyId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      target_endpoint_id: {
        value: cdktf.stringToHclTerraform(this._targetEndpointId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      target_model: {
        value: cdktf.stringToHclTerraform(this._targetModel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      workspace_id: {
        value: cdktf.stringToHclTerraform(this._workspaceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
