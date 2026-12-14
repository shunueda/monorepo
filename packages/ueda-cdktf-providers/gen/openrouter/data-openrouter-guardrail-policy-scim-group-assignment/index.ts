// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/data-sources/guardrail_policy_scim_group_assignment
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface DataOpenrouterGuardrailPolicyScimGroupAssignmentConfig extends cdktf.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/data-sources/guardrail_policy_scim_group_assignment#mapping_id DataOpenrouterGuardrailPolicyScimGroupAssignment#mapping_id}
  */
  readonly mappingId: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/data-sources/guardrail_policy_scim_group_assignment openrouter_guardrail_policy_scim_group_assignment}
*/
export class DataOpenrouterGuardrailPolicyScimGroupAssignment extends cdktf.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_guardrail_policy_scim_group_assignment";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a DataOpenrouterGuardrailPolicyScimGroupAssignment resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataOpenrouterGuardrailPolicyScimGroupAssignment to import
  * @param importFromId The id of the existing DataOpenrouterGuardrailPolicyScimGroupAssignment that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/data-sources/guardrail_policy_scim_group_assignment#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataOpenrouterGuardrailPolicyScimGroupAssignment to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_guardrail_policy_scim_group_assignment", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.418/docs/data-sources/guardrail_policy_scim_group_assignment openrouter_guardrail_policy_scim_group_assignment} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataOpenrouterGuardrailPolicyScimGroupAssignmentConfig
  */
  public constructor(scope: Construct, id: string, config: DataOpenrouterGuardrailPolicyScimGroupAssignmentConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_guardrail_policy_scim_group_assignment',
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
    this._mappingId = config.mappingId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // budget - computed: true, optional: false, required: false
  public get budget() {
    return this.getStringAttribute('budget');
  }

  // mapping_id - computed: false, optional: false, required: true
  private _mappingId?: string; 
  public get mappingId() {
    return this.getStringAttribute('mapping_id');
  }
  public set mappingId(value: string) {
    this._mappingId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get mappingIdInput() {
    return this._mappingId;
  }

  // model_availability - computed: true, optional: false, required: false
  public get modelAvailability() {
    return this.getStringAttribute('model_availability');
  }

  // moderation - computed: true, optional: false, required: false
  public get moderation() {
    return this.getStringAttribute('moderation');
  }

  // rate_limit - computed: true, optional: false, required: false
  public get rateLimit() {
    return this.getStringAttribute('rate_limit');
  }

  // scim_group_id - computed: true, optional: false, required: false
  public get scimGroupId() {
    return this.getStringAttribute('scim_group_id');
  }

  // scim_group_mapping_id - computed: true, optional: false, required: false
  public get scimGroupMappingId() {
    return this.getStringAttribute('scim_group_mapping_id');
  }

  // workspace_id - computed: true, optional: false, required: false
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      mapping_id: cdktf.stringToTerraform(this._mappingId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      mapping_id: {
        value: cdktf.stringToHclTerraform(this._mappingId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
