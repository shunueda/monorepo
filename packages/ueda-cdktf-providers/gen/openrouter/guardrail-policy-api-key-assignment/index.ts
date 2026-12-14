// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface GuardrailPolicyApiKeyAssignmentConfig extends cdktf.TerraformMetaArguments {
  /**
  * Hash of the API key to assign the policy to, for example `openrouter_api_key.example.hash`. Not the secret key itself. Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment#key_hash GuardrailPolicyApiKeyAssignment#key_hash}
  */
  readonly keyHash: string;
  /**
  * ID of the policy to assign, for example `openrouter_guardrail_policy_moderation.example.id`. Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment#policy_id GuardrailPolicyApiKeyAssignment#policy_id}
  */
  readonly policyId: string;
  /**
  * Type of the policy being assigned: `budget`, `model_availability`, `moderation` or `rate_limit`. Must match the policy's own type. This provider creates `budget`, `model_availability` and `moderation` policies; a `rate_limit` policy is created elsewhere. Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment#policy_type GuardrailPolicyApiKeyAssignment#policy_type}
  */
  readonly policyType: string;
  /**
  * Workspace the policy belongs to. Required for an organization management key; a workspace-scoped key defaults to its own workspace and gets 403 for any other.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment#workspace_id GuardrailPolicyApiKeyAssignment#workspace_id}
  */
  readonly workspaceId?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment openrouter_guardrail_policy_api_key_assignment}
*/
export class GuardrailPolicyApiKeyAssignment extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_guardrail_policy_api_key_assignment";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a GuardrailPolicyApiKeyAssignment resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the GuardrailPolicyApiKeyAssignment to import
  * @param importFromId The id of the existing GuardrailPolicyApiKeyAssignment that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the GuardrailPolicyApiKeyAssignment to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_guardrail_policy_api_key_assignment", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/resources/guardrail_policy_api_key_assignment openrouter_guardrail_policy_api_key_assignment} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options GuardrailPolicyApiKeyAssignmentConfig
  */
  public constructor(scope: Construct, id: string, config: GuardrailPolicyApiKeyAssignmentConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_guardrail_policy_api_key_assignment',
      terraformGeneratorMetadata: {
        providerName: 'openrouter',
        providerVersion: '0.3.418'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._keyHash = config.keyHash;
    this._policyId = config.policyId;
    this._policyType = config.policyType;
    this._workspaceId = config.workspaceId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // key_hash - computed: false, optional: false, required: true
  private _keyHash?: string; 
  public get keyHash() {
    return this.getStringAttribute('key_hash');
  }
  public set keyHash(value: string) {
    this._keyHash = value;
  }
  // Temporarily expose input value. Use with caution.
  public get keyHashInput() {
    return this._keyHash;
  }

  // policy_id - computed: false, optional: false, required: true
  private _policyId?: string; 
  public get policyId() {
    return this.getStringAttribute('policy_id');
  }
  public set policyId(value: string) {
    this._policyId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get policyIdInput() {
    return this._policyId;
  }

  // policy_type - computed: false, optional: false, required: true
  private _policyType?: string; 
  public get policyType() {
    return this.getStringAttribute('policy_type');
  }
  public set policyType(value: string) {
    this._policyType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get policyTypeInput() {
    return this._policyType;
  }

  // workspace_id - computed: false, optional: true, required: false
  private _workspaceId?: string; 
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }
  public set workspaceId(value: string) {
    this._workspaceId = value;
  }
  public resetWorkspaceId() {
    this._workspaceId = undefined;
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
      key_hash: cdktf.stringToTerraform(this._keyHash),
      policy_id: cdktf.stringToTerraform(this._policyId),
      policy_type: cdktf.stringToTerraform(this._policyType),
      workspace_id: cdktf.stringToTerraform(this._workspaceId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      key_hash: {
        value: cdktf.stringToHclTerraform(this._keyHash),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      policy_id: {
        value: cdktf.stringToHclTerraform(this._policyId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      policy_type: {
        value: cdktf.stringToHclTerraform(this._policyType),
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
