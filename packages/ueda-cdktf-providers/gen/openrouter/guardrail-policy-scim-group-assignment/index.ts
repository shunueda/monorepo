// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface GuardrailPolicyScimGroupAssignmentConfig extends cdktf.TerraformMetaArguments {
  /**
  * ID of the budget guardrail policy (`openrouter_guardrail_policy_budget`) to attach to this SCIM group mapping. Omit or set to `null` to clear.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment#budget GuardrailPolicyScimGroupAssignment#budget}
  */
  readonly budget?: string;
  /**
  * ID of the SCIM group mapping (`openrouter_scim_group_mapping.example.id`). Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment#mapping_id GuardrailPolicyScimGroupAssignment#mapping_id}
  */
  readonly mappingId: string;
  /**
  * ID of the model availability guardrail policy (`openrouter_guardrail_policy_model_availability`) to attach to this SCIM group mapping. Omit or set to `null` to clear.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment#model_availability GuardrailPolicyScimGroupAssignment#model_availability}
  */
  readonly modelAvailability?: string;
  /**
  * ID of the moderation guardrail policy (`openrouter_guardrail_policy_moderation`) to attach to this SCIM group mapping. Omit or set to `null` to clear.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment#moderation GuardrailPolicyScimGroupAssignment#moderation}
  */
  readonly moderation?: string;
  /**
  * ID of the capacity (`rate_limit`) guardrail policy to attach to this SCIM group mapping. Enterprise private beta feature that also requires capacity policies to be enabled for the organization (included with the Enterprise plan); the API answers `403` otherwise. Only sent when configured or when clearing a previously set value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment#rate_limit GuardrailPolicyScimGroupAssignment#rate_limit}
  */
  readonly rateLimit?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment openrouter_guardrail_policy_scim_group_assignment}
*/
export class GuardrailPolicyScimGroupAssignment extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_guardrail_policy_scim_group_assignment";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a GuardrailPolicyScimGroupAssignment resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the GuardrailPolicyScimGroupAssignment to import
  * @param importFromId The id of the existing GuardrailPolicyScimGroupAssignment that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the GuardrailPolicyScimGroupAssignment to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_guardrail_policy_scim_group_assignment", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/guardrail_policy_scim_group_assignment openrouter_guardrail_policy_scim_group_assignment} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options GuardrailPolicyScimGroupAssignmentConfig
  */
  public constructor(scope: Construct, id: string, config: GuardrailPolicyScimGroupAssignmentConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_guardrail_policy_scim_group_assignment',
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
    this._budget = config.budget;
    this._mappingId = config.mappingId;
    this._modelAvailability = config.modelAvailability;
    this._moderation = config.moderation;
    this._rateLimit = config.rateLimit;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // budget - computed: false, optional: true, required: false
  private _budget?: string; 
  public get budget() {
    return this.getStringAttribute('budget');
  }
  public set budget(value: string) {
    this._budget = value;
  }
  public resetBudget() {
    this._budget = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get budgetInput() {
    return this._budget;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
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

  // model_availability - computed: false, optional: true, required: false
  private _modelAvailability?: string; 
  public get modelAvailability() {
    return this.getStringAttribute('model_availability');
  }
  public set modelAvailability(value: string) {
    this._modelAvailability = value;
  }
  public resetModelAvailability() {
    this._modelAvailability = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelAvailabilityInput() {
    return this._modelAvailability;
  }

  // moderation - computed: false, optional: true, required: false
  private _moderation?: string; 
  public get moderation() {
    return this.getStringAttribute('moderation');
  }
  public set moderation(value: string) {
    this._moderation = value;
  }
  public resetModeration() {
    this._moderation = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get moderationInput() {
    return this._moderation;
  }

  // rate_limit - computed: false, optional: true, required: false
  private _rateLimit?: string; 
  public get rateLimit() {
    return this.getStringAttribute('rate_limit');
  }
  public set rateLimit(value: string) {
    this._rateLimit = value;
  }
  public resetRateLimit() {
    this._rateLimit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rateLimitInput() {
    return this._rateLimit;
  }

  // scim_group_id - computed: true, optional: false, required: false
  public get scimGroupId() {
    return this.getStringAttribute('scim_group_id');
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
      budget: cdktf.stringToTerraform(this._budget),
      mapping_id: cdktf.stringToTerraform(this._mappingId),
      model_availability: cdktf.stringToTerraform(this._modelAvailability),
      moderation: cdktf.stringToTerraform(this._moderation),
      rate_limit: cdktf.stringToTerraform(this._rateLimit),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      budget: {
        value: cdktf.stringToHclTerraform(this._budget),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      mapping_id: {
        value: cdktf.stringToHclTerraform(this._mappingId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      model_availability: {
        value: cdktf.stringToHclTerraform(this._modelAvailability),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      moderation: {
        value: cdktf.stringToHclTerraform(this._moderation),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      rate_limit: {
        value: cdktf.stringToHclTerraform(this._rateLimit),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
