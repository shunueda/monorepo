// https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/scim_organization_role_mapping
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface ScimOrganizationRoleMappingConfig extends cdktf.TerraformMetaArguments {
  /**
  * Organization role granted to members of the mapped SCIM group. Must be one of `admin`, `member` or `viewer`. `viewer` grants read-only organization access and is available only to organizations with viewer roles enabled; other organizations receive a 400 error. Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/scim_organization_role_mapping#role ScimOrganizationRoleMapping#role}
  */
  readonly role: string;
  /**
  * ID of the SCIM group (from `data.openrouter_scim_groups`). Requires replacement if changed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/scim_organization_role_mapping#scim_group_id ScimOrganizationRoleMapping#scim_group_id}
  */
  readonly scimGroupId: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/scim_organization_role_mapping openrouter_scim_organization_role_mapping}
*/
export class ScimOrganizationRoleMapping extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "openrouter_scim_organization_role_mapping";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a ScimOrganizationRoleMapping resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the ScimOrganizationRoleMapping to import
  * @param importFromId The id of the existing ScimOrganizationRoleMapping that should be imported. Refer to the {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/scim_organization_role_mapping#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the ScimOrganizationRoleMapping to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "openrouter_scim_organization_role_mapping", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/openrouterteam/openrouter/0.3.511/docs/resources/scim_organization_role_mapping openrouter_scim_organization_role_mapping} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options ScimOrganizationRoleMappingConfig
  */
  public constructor(scope: Construct, id: string, config: ScimOrganizationRoleMappingConfig) {
    super(scope, id, {
      terraformResourceType: 'openrouter_scim_organization_role_mapping',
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
    this._role = config.role;
    this._scimGroupId = config.scimGroupId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // precedence - computed: true, optional: false, required: false
  public get precedence() {
    return this.getNumberAttribute('precedence');
  }

  // role - computed: false, optional: false, required: true
  private _role?: string; 
  public get role() {
    return this.getStringAttribute('role');
  }
  public set role(value: string) {
    this._role = value;
  }
  // Temporarily expose input value. Use with caution.
  public get roleInput() {
    return this._role;
  }

  // scim_group_display_name - computed: true, optional: false, required: false
  public get scimGroupDisplayName() {
    return this.getStringAttribute('scim_group_display_name');
  }

  // scim_group_id - computed: false, optional: false, required: true
  private _scimGroupId?: string; 
  public get scimGroupId() {
    return this.getStringAttribute('scim_group_id');
  }
  public set scimGroupId(value: string) {
    this._scimGroupId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get scimGroupIdInput() {
    return this._scimGroupId;
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      role: cdktf.stringToTerraform(this._role),
      scim_group_id: cdktf.stringToTerraform(this._scimGroupId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      role: {
        value: cdktf.stringToHclTerraform(this._role),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      scim_group_id: {
        value: cdktf.stringToHclTerraform(this._scimGroupId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
